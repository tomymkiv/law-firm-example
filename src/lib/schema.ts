import { site } from "@/data/site";

export type SchemaNode = Record<string, unknown>;

// Envoltorio único: cada ruta agrega nodos a este @graph desde su página.
export const graph = (nodes: SchemaNode[]): SchemaNode => ({
	"@context": "https://schema.org",
	"@graph": nodes,
});

// Nodo de la abogada. Dirección, zona, horario y contacto salen de site.ts para
// que el schema, el footer y la ficha de Google digan lo mismo.
export const legalService = (homeUrl: string, image: string): SchemaNode => ({
	"@type": "LegalService",
	"@id": `${homeUrl}#abogada`,
	name: site.name,
	url: homeUrl,
	image,
	address: {
		"@type": "PostalAddress",
		streetAddress: site.street,
		postalCode: site.postalCode,
		addressLocality: site.locality,
		addressRegion: site.region,
		addressCountry: site.country,
	},
	geo: {
		"@type": "GeoCoordinates",
		latitude: site.geo.lat,
		longitude: site.geo.lng,
	},
	areaServed: site.served.map((name) => ({ "@type": "City", name })),
	openingHours: site.openingHours,
	founder: { "@id": `${homeUrl}#persona` },
	hasOfferCatalog: {
		"@type": "OfferCatalog",
		name: "Servicios jurídicos",
		itemListElement: site.services.map((service) => ({
			"@type": "Offer",
			itemOffered: {
				"@type": "Service",
				name: service.name,
				description: service.description,
			},
		})),
	},
	knowsLanguage: "es-AR",
	...(site.phone !== "reemplazar" ? { telephone: site.phoneUri } : {}),
	...(site.email !== "reemplazar" ? { email: site.email } : {}),
});

export const person = (homeUrl: string): SchemaNode => ({
	"@type": "Person",
	"@id": `${homeUrl}#persona`,
	name: site.name,
	jobTitle: "Abogada",
	worksFor: { "@id": `${homeUrl}#abogada` },
	knowsAbout: site.services.map((service) => service.name),
});

export const webSite = (homeUrl: string): SchemaNode => ({
	"@type": "WebSite",
	url: homeUrl,
	name: site.name,
	inLanguage: "es-AR",
});

export const breadcrumbList = (trail: { name: string; item: string }[]): SchemaNode => ({
	"@type": "BreadcrumbList",
	itemListElement: trail.map((step, index) => ({
		"@type": "ListItem",
		position: index + 1,
		...step,
	})),
});

export const faqPage = (faqs: { q: string; a: string }[]): SchemaNode => ({
	"@type": "FAQPage",
	mainEntity: faqs.map((faq) => ({
		"@type": "Question",
		name: faq.q,
		acceptedAnswer: { "@type": "Answer", text: faq.a },
	})),
});
