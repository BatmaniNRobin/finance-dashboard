# finance-dashboard

Personal finance dashboard prototype for Plaid-linked transaction history, categorized reporting, uploads, and future retrieval/question-answering over financial data.

**Status:** prototype/migration in progress. Do not connect production bank accounts until the Plaid flow, access-token encryption, sync cursor handling, tests, and access controls are completed.

## Stack

- Next.js App Router, React, and TypeScript
- Prisma with PostgreSQL/pgvector
- Plaid API, defaulting to sandbox
- Yarn 4 (the Dockerfile uses the checked-in Yarn release)

## Local development

```sh
cp .env.example .env.local
# fill in sandbox Plaid credentials and add a local DATABASE_URL;
# the checked-in example is Plaid-oriented and does not define every required value
yarn install
yarn dev
```

Open http://localhost:3000.

The Docker composition starts the app plus pgvector-enabled PostgreSQL:

```sh
docker compose config
docker compose up --build
```

## Verify

```sh
yarn lint
yarn build
docker compose config
```

There is currently no meaningful automated test suite. The Prisma schema includes pgvector-backed embedding placeholders, but database URL/migration wiring is still prototype work; treat verification as incomplete until migrations, seeds, and tests exist.

## Data and security

Financial data is highly sensitive. Use Plaid sandbox for development, never commit real tokens or bank data, and verify the implementation behind `accessTokenEnc` before storing real access tokens. Any deployment should be private/Tailscale-only or behind strong authentication, with PostgreSQL backups in place.

See `ARCHITECTURE.md`, `DECISIONS.md`, `HANDOFF.md`, and `LICENSES.md` for concise operating docs.
