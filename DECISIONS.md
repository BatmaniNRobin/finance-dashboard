# Decisions

- 2026-12-26: Documentation audit recorded the currently implicit project decisions below; earlier informal decisions may not be represented.
- PostgreSQL is the system of record and pgvector is included for future semantic/RAG workflows.
- Yarn 4 is the package manager; the Dockerfile uses the checked-in Yarn release rather than npm.
- Plaid sandbox is the default environment until the data model, token handling, and sync flow are complete.
- The repository is a prototype migration in progress, not a production finance system.
