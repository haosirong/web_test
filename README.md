# ANTAO website

Static Astro website for [antao-smart.com](https://antao-smart.com), deployed as a
Cloudflare Worker with static assets.

## Local development

Use Node.js 22.23.4 or newer. On this Mac, Node is available through nvm:

```sh
nvm use 22.24.0
npm ci
npm run dev
```

For background development, use:

```sh
npx astro dev --background
npx astro dev status
npx astro dev logs
npx astro dev stop
```

The Astro dev server does not run the Worker `/api/inquiry` endpoint. To test
the full inquiry flow locally, run `npm run build` and then
`npx wrangler dev`.

## Checks

```sh
npm run check
npm run build
```

## Deployment

The Cloudflare Worker is named `web-test`. Its configuration is in
[wrangler.jsonc](./wrangler.jsonc); `npm run deploy` builds the site and
deploys both the assets and the Worker.

```sh
npx wrangler login
npm run deploy
```

The custom domains `antao-smart.com` and `www.antao-smart.com` are declared
in the Wrangler configuration. Cloudflare creates the DNS records and TLS
certificates for these Custom Domains. The Worker issues a 301 redirect from
`www.antao-smart.com` to the canonical `https://antao-smart.com` URL.

### Inquiry email

The `/contact/` form posts to the Worker at `/api/inquiry`. The Worker sends
the inquiry with the `EMAIL` binding in [wrangler.jsonc](./wrangler.jsonc).
Before the first real submission, a Cloudflare account admin must:

1. Onboard `antao-smart.com` in **Compute → Email Service → Email Sending**.
2. Verify `hsr266@126.com` as a destination address for the account (required
   on the Workers Free plan).
3. Deploy the Worker after the domain is onboarded.

The sender address is `website@antao-smart.com`; replies go to the visitor's
email address. If Email Service is not ready, the form shows an error and
offers the email and WhatsApp alternatives instead of claiming success.

## Project structure

```text
src/
  components/      Header, footer, inquiry form, specification table
  data/            Shared site contact details and inquiry subjects
  layouts/         Head metadata, shared styles, campaign attribution
  pages/           Home, product, contact, about, privacy, thank-you, 404, sitemap
worker/
  index.ts         Inquiry endpoint and email delivery
public/            Robots file and icons
wrangler.jsonc     Cloudflare Worker, assets, email binding, custom domains
```
