# PokéDeck Suggester (MVP) — PostgreSQL Ready

A super simple Next.js app that **suggests Pokémon TCG decks** using an **organic card database** — cards only exist if users added them. Uses **PostgreSQL** via Prisma.

## Stack
- Next.js 14 (App Router, route handlers)
- Prisma + **PostgreSQL**
- Tailwind CSS

## Local Postgres (Option A: Docker)
```bash
# 1) Start Postgres
docker compose up -d

# 2) Install deps
npm install

# 3) Push schema
npm run db:push

# 4) Dev server
npm run dev
```

Your default DB is exposed at:
```
postgresql://postgres:postgres@localhost:5432/poke_deck_suggester?schema=public
```

## Local Postgres (Option B: Your own instance)
- Create a database (e.g., `poke_deck_suggester`).
- Update `.env` -> `DATABASE_URL` accordingly.
- Run `npm run db:push` and then `npm run dev`.

## How to use
1. **Add cards** by name (e.g., `Miraidon ex`). The global DB is organically seeded as users add names.
2. Cards you add also go into **My Collection**.
3. Click **Get Suggestions** to see deck ideas when you own ≥70% of an archetype’s core.

## Important
- No external Pokémon API; everything is **user-supplied**.
- A cookie-based anonymous user is created automatically.
- You can extend card fields (type/subtype/image) via `/api/cards` later.
- Archetypes defined in `data/archetypes.ts`.
- DB schema in `prisma/schema.prisma`.

## Scripts
- `npm run db:push` – apply Prisma schema to your Postgres DB
- `npm run dev` – run Next.js in dev
- `npm run build` / `npm start` – production build and start
