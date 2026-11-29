# Project Setup — zolai-web

## Stack
- Next.js 15, React 19, Hono, Prisma, Bun

## Setup
- `bun install`
- Copy `.env.example` to `.env`; set DB/auth/provider secrets via env vars.

## Development
- `bun run dev`

## Validation
- `bun run lint`
- `bun run build`
- `bun test` (if present)

## Notes
- Read `zolai-web/AGENTS.md` before editing.
- Keep secrets in env vars/secret stores; never commit `.env`.
- Use Conventional Commits and verify changes before handoff.
