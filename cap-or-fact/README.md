# Cap or Fact

Responsive Next.js frontend prototype for an evidence-led fact-checking platform focused on Bangladesh.

## Run locally

1. Install Node.js 18.17 or newer.
2. Run `pnpm install` (or `npm install`).
3. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_API_URL` to your FastAPI base URL. Leave it unset to use mock data.
4. Run `pnpm dev` and open `http://localhost:3000`.

## Routes

Public: `/`, `/check`, `/result/[id]`, `/trending`, `/fact-checks`, `/chat`, `/methodology`, `/about`, `/contact`.

Reviewer: `/login`, `/admin`, `/admin/reviews`, `/admin/appeals`, `/admin/users`, `/admin/corrections`.

The reviewer middleware and login cookie are demo placeholders only. Replace them with verified backend sessions and role authorization before deployment.

## API preparation

`lib/api/index.ts` centralizes calls for `POST /check`, `GET /claims/{id}`, `GET /trending`, `GET /fact-checks`, `POST /appeals` and `POST /chat`. When the API URL is unset or unavailable, it returns mock responses from `data/mock.ts`.
