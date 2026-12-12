// NAP y zona de atención en un solo lugar: schema, footer y contacto tienen que
// decir exactamente lo mismo o Google no consolida la ficha local.
// shortcut: teléfono, correo y WhatsApp sin confirmar; reemplazar antes de publicar.
const street = "Av. V. Fair 1451";
const postalCode = "B1805";
const locality = "Esteban Echeverría";
const region = "Provincia de Buenos Aires";

export const site = {
	street,
	postalCode,
	locality,
	region,
	country: "AR",
	// Lo que se busca es la zona, no el domicilio.
	served: ["Monte Grande", "Esteban Echeverría"],
	phone: "reemplazar",
	email: "reemplazar",
	whatsapp: "reemplazar",
} as const;

export const addressLine = `${street}, ${postalCode} ${locality}, ${region}`;

export const mapsUrl = `https://maps.google.com/?q=${encodeURIComponent(`${addressLine}, Argentina`)}`;
