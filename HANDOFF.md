# Owner handoff

## Required owner actions / verification before real use

- [ ] Finish and test the Plaid Link flow, exchange/public-token flow, transaction sync cursor handling, and encryption of stored access tokens before connecting real accounts.
- [ ] Provide `DATABASE_URL` and Plaid sandbox credentials locally; never commit real secrets.
- [ ] Add automated tests and a migration/seed workflow before trusting reports or chat output.
- [ ] Use strong access control/Tailscale for any deployed instance and back up the PostgreSQL volume.

## Standing rules

- Keep deployments private (localhost, LAN, Tailscale, or an authenticated reverse proxy) unless a README explicitly says otherwise.
- Never commit secrets, real personal data, live API tokens, database dumps, or uploaded user artifacts.
- After deployment changes, update this file with the exact credential, backup, scheduler, and device-QA steps the owner still needs to perform.
