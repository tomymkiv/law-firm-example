// NAP y zona de atención en un solo lugar: schema, footer y contacto tienen que
// decir exactamente lo mismo o Google no consolida la ficha local.
// shortcut: número provisorio; reemplazar antes de publicar.
export const site = {
	name: "Dra. Claudia Vergara",
	street: "Av. V. Fair 1451",
	// Localidad (lo que se busca). Esteban Echeverría es el partido y va sólo en
	// el texto: PostalAddress no tiene campo propio para el partido.
	locality: "Monte Grande",
	partido: "Esteban Echeverría",
	postalCode: "B1805",
	region: "Provincia de Buenos Aires",
	country: "AR",
	served: ["Monte Grande", "Esteban Echeverría"],
	// Falta el día de la semana; sin eso no se puede publicar openingHours en el schema.
	hours: "9:00 a 18:00",
	phone: "11 3312 3192",
	// Mismo número para schema y enlaces tel:.
	phoneUri: "+541133123192",
	email: "lawsgmail@gmail.com",
	// Coordenadas del mapa de /contacto, redondeadas a 5 decimales.
	geo: { lat: -34.81245, lng: -58.49657 },
	// Mismo horario que "hours", en formato schema.org. Días asumidos: lunes a viernes.
	openingHours: "Mo-Fr 09:00-18:00",
	services: [
		{
			name: "Derecho penal",
			description: "Defensa penal desde la primera diligencia hasta la sentencia.",
		},
		{
			name: "Derecho laboral",
			description: "Despidos, tutela de derechos fundamentales y cobro de prestaciones ante los tribunales del trabajo.",
		},
		{
			name: "Derecho de familia",
			description: "Divorcio y separación, cuidado personal, alimentos y medidas de protección.",
		},
	],
} as const;

const { street, postalCode, locality, partido, region } = site;

// Única forma válida de la dirección en toda la web.
export const addressLine = `${street}, ${postalCode} ${locality}, ${partido}, ${region}`;

export const mapsUrl = `https://maps.google.com/?q=${encodeURIComponent(`${addressLine}, Argentina`)}`;

// WhatsApp usa el mismo número que el teléfono.
export const whatsappUrl = `https://wa.me/${site.phoneUri.replace(/\D/g, "")}`;
