export type InquirySubjectKind = 'product' | 'category';

export interface InquirySubject {
	kind: InquirySubjectKind;
	slug: string;
	label: string;
}

export const productInquirySubjects: InquirySubject[] = [
	{ kind: 'product', slug: 'vk-v9', label: 'VK V9 Flight Controller' },
];

export const categoryInquirySubjects: InquirySubject[] = [
	{ kind: 'category', slug: 'autopilot', label: 'Autopilot' },
	{ kind: 'category', slug: 'link-controller', label: 'Link & Controller' },
	{ kind: 'category', slug: 'propulsion', label: 'Propulsion System' },
	{ kind: 'category', slug: 'gimbal', label: 'Gimbal Camera' },
	{ kind: 'category', slug: 'battery-power', label: 'Battery & Power' },
	{ kind: 'category', slug: 'spraying-system', label: 'Spraying System' },
];

export const inquirySubjects: InquirySubject[] = [
	...productInquirySubjects,
	...categoryInquirySubjects,
];

export function inquiryPath(subject: Pick<InquirySubject, 'kind' | 'slug'>): string {
	const parameter = subject.kind === 'product' ? 'product' : 'category';
	return `/contact/?${parameter}=${encodeURIComponent(subject.slug)}`;
}

export function categoryInquiryPath(slug: string): string {
	const subject = categoryInquirySubjects.find((item) => item.slug === slug);

	if (!subject) {
		throw new Error(`Unknown product category: ${slug}`);
	}

	return inquiryPath(subject);
}
