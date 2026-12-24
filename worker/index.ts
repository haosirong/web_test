import { site } from '../src/data/site';

const SENDER_EMAIL = 'website@antao-smart.com';
const SENDER_NAME = 'ANTAO Website';
const MAX_BODY_BYTES = 32_000;
const MIN_FORM_TIME_MS = 2_000;

interface EmailMessage {
	to: string | { email: string; name: string };
	from: string | { email: string; name: string };
	subject: string;
	text: string;
	replyTo?: string | { email: string; name: string };
}

interface EmailBinding {
	send(message: EmailMessage): Promise<{ messageId: string }>;
}

interface AssetsBinding {
	fetch(request: Request): Promise<Response>;
}

interface Env {
	EMAIL: EmailBinding;
	ASSETS: AssetsBinding;
}

type Payload = Record<string, unknown>;

const json = (body: Payload, status = 200) =>
	new Response(JSON.stringify(body), {
		status,
		headers: {
			'Content-Type': 'application/json; charset=utf-8',
			'Cache-Control': 'no-store',
		},
	});

function clean(value: unknown, maximumLength: number, multiline = false): string {
	if (typeof value !== 'string') {
		return '';
	}

	const normalized = multiline
		? value.replace(/\r\n/g, '\n').trim()
		: value.replace(/[\r\n\t]+/g, ' ').trim();

	return normalized.slice(0, maximumLength);
}

function isValidEmail(value: string): boolean {
	return value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

function formatOptional(label: string, value: string): string {
	return value ? `${label}: ${value}` : `${label}: Not provided`;
}

async function handleInquiry(request: Request, env: Env, requestUrl: URL): Promise<Response> {
	if (request.method !== 'POST') {
		return new Response(JSON.stringify({ error: 'METHOD_NOT_ALLOWED' }), {
			status: 405,
			headers: {
				Allow: 'POST',
				'Content-Type': 'application/json; charset=utf-8',
				'Cache-Control': 'no-store',
			},
		});
	}

	const origin = request.headers.get('Origin');
	if (!origin || origin !== requestUrl.origin) {
		return json({ error: 'FORBIDDEN' }, 403);
	}

	if (!(request.headers.get('Content-Type') || '').toLowerCase().includes('application/json')) {
		return json({ error: 'INVALID_CONTENT_TYPE' }, 415);
	}

	const rawBody = await request.text();

	if (rawBody.length > MAX_BODY_BYTES) {
		return json({ error: 'TOO_LARGE' }, 413);
	}

	let payload: Payload;

	try {
		const parsed = JSON.parse(rawBody);
		if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
			return json({ error: 'INVALID_INPUT' }, 400);
		}
		payload = parsed as Payload;
	} catch {
		return json({ error: 'INVALID_INPUT' }, 400);
	}

	// A filled honeypot receives a success response so automated senders do not
	// learn how the filter works. Real visitors never see or fill this field.
	if (clean(payload.website, 200)) {
		return json({ ok: true });
	}

	const formElapsedMs = Number(payload.formElapsedMs);
	if (!Number.isFinite(formElapsedMs) || formElapsedMs < MIN_FORM_TIME_MS) {
		return json({ error: 'TOO_FAST' }, 400);
	}

	const name = clean(payload.name, 120);
	const email = clean(payload.email, 254);
	const country = clean(payload.country, 100);
	const company = clean(payload.company, 160);
	const phone = clean(payload.phone, 60);
	const product = clean(payload.product, 160);
	const quantity = clean(payload.quantity, 80);
	const message = clean(payload.message, 5_000, true);

	if (!name || !country || !message || !isValidEmail(email)) {
		return json({ error: 'INVALID_INPUT' }, 400);
	}

	const sourcePage = clean(payload.sourcePage, 300);
	const landingPage = clean(payload.landingPage, 500);
	const utmSource = clean(payload.utmSource, 200);
	const utmMedium = clean(payload.utmMedium, 200);
	const utmCampaign = clean(payload.utmCampaign, 200);
	const utmTerm = clean(payload.utmTerm, 200);
	const utmContent = clean(payload.utmContent, 200);
	const subjectLabel = product || 'General inquiry';

	const subject = clean(
		`Website inquiry — ${subjectLabel} — ${name}`,
		240,
	);
	const lines = [
		'New inquiry from antao-smart.com',
		'',
		`Name: ${name}`,
		`Email: ${email}`,
		`Country: ${country}`,
		formatOptional('Company', company),
		formatOptional('WhatsApp or phone', phone),
		formatOptional('Product or model', product),
		formatOptional('Quantity', quantity),
		'',
		'Message:',
		message,
		'',
		'---',
		formatOptional('Source page', sourcePage),
		formatOptional('Landing page', landingPage),
		formatOptional('UTM source', utmSource),
		formatOptional('UTM medium', utmMedium),
		formatOptional('UTM campaign', utmCampaign),
		formatOptional('UTM term', utmTerm),
		formatOptional('UTM content', utmContent),
		`Submitted at: ${new Date().toISOString()}`,
	];

	try {
		await env.EMAIL.send({
			to: site.email,
			from: { email: SENDER_EMAIL, name: SENDER_NAME },
			replyTo: { email, name },
			subject,
			text: lines.join('\n'),
		});

		return json({ ok: true });
	} catch (error) {
		console.error(
			'Inquiry email could not be sent',
			error instanceof Error && 'code' in error
				? { code: error.code, message: error.message }
				: error instanceof Error
					? error.message
					: 'Unknown error',
		);

		return json({ error: 'SEND_FAILED' }, 502);
	}
}

export default {
	async fetch(request: Request, env: Env): Promise<Response> {
		const url = new URL(request.url);

		if (url.hostname === 'www.antao-smart.com') {
			return Response.redirect(
				`https://antao-smart.com${url.pathname}${url.search}`,
				301,
			);
		}

		if (url.pathname === '/api/inquiry') {
			return handleInquiry(request, env, url);
		}

		if (url.pathname.startsWith('/api/')) {
			return json({ error: 'NOT_FOUND' }, 404);
		}

		return env.ASSETS.fetch(request);
	},
};
