export const site = {
	name: 'ANTAO',
	url: 'https://antao-smart.com',
	email: 'hsr266@126.com',
	whatsappNumber: '601116645483',
	whatsappDisplay: '+60 11-1664 5483',
} as const;

export const defaultWhatsAppMessage =
	"Hello ANTAO, I'd like to ask about Agras drone components.";

export function whatsappHref(message = defaultWhatsAppMessage): string {
	return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function mailtoHref(subject = 'Agras drone component inquiry'): string {
	return `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
}
