# Architecture

## Purpose

`finance-dashboard` is a personal finance dashboard prototype for Plaid-linked transaction history, categorized reporting, uploads, and future retrieval/question-answering over financial data.

## Shape

- Implementation: Next.js App Router, React, TypeScript, Prisma, PostgreSQL with pgvector, and the Plaid API.

- `app/` — dashboard pages, API routes, and UI styling
- `app/api/` — categories, transactions, uploads, and Plaid link-token endpoints
- `lib/` — Prisma, Plaid, utility, and retrieval-oriented helpers
- `prisma/` — PostgreSQL schema for users, Plaid items, accounts, transactions, documents, chunks, and chat sessions
- `docker-compose.yml` — local app plus pgvector-enabled PostgreSQL composition

## Trust boundaries and operational constraints

- Financial data and Plaid access tokens are highly sensitive; sandbox mode is the only safe default for development.
- The schema names `accessTokenEnc`, but encryption/key-management behavior must be verified before real use.
- The Plaid link-token route is currently prototype-quality and must not be treated as a complete secure integration.
- Do not commit real bank data, access tokens, or production Plaid secrets.

## Verification

Run the smallest relevant set from a clean checkout:

```sh
yarn lint
yarn build
docker compose config
```

Tests should remain deterministic and network-isolated unless a README explicitly documents an owner-run live integration check.

## Change guidance

Keep external-service access behind small adapter/client modules, keep business rules in testable pure modules where practical, and record behavior-changing tradeoffs in `DECISIONS.md`. Update `HANDOFF.md` whenever deployment, credentials, backup, or owner-device QA requirements change.
