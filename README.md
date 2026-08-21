# Ordrpe

Next.js storefront for [www.ordrpe.com](https://www.ordrpe.com), connected to the live Ordrpe API (`https://api.ordrpe.com/api/v1`).

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment

Copy `.env.local` values as needed:

- `NEXT_PUBLIC_API_BASE_URL` — API base (default production API)
- `NEXT_PUBLIC_SITE_URL` — public site URL

## Scripts

- `npm run dev` — local development
- `npm run build` — production build
- `npm run start` — serve production build
- `npm run lint` — ESLint
