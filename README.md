# Milestone 1: Architecture and environment

## Included code

Project configuration, router, shared application shell, demo role context, and runtime error handling.

These are unchanged files from the existing frontend demo, grouped by relevance to this milestone. Shared files appear in multiple milestones because they support more than one feature.

## File map

- `.lovable/project.json` — Supporting source/configuration file; original path preserved.
- `AGENTS.md` — Supporting source/configuration file; original path preserved.
- `bun.lock` — Supporting source/configuration file; original path preserved.
- `bunfig.toml` — Supporting source/configuration file; original path preserved.
- `package.json` — Dependency list and commands for local development, builds, and tests.
- `src/components/pg/TopBar.tsx` — Five-tab navigation and demo role switcher.
- `src/components/pg/role.tsx` — In-memory demo role context; not real sign-in or authorization.
- `src/lib/error-capture.ts` — Supporting source/configuration file; original path preserved.
- `src/lib/error-page.ts` — Supporting source/configuration file; original path preserved.
- `src/lib/lovable-error-reporting.ts` — Supporting source/configuration file; original path preserved.
- `src/routeTree.gen.ts` — Supporting source/configuration file; original path preserved.
- `src/router.tsx` — Router and per-request query client configuration.
- `src/routes/__root.tsx` — Shared application shell, providers, styles, and notifications.
- `src/server.ts` — Server rendering error wrapper.
- `src/start.ts` — Request middleware and error handling.
- `tsconfig.json` — Supporting source/configuration file; original path preserved.
- `vite.config.ts` — Supporting source/configuration file; original path preserved.

## Not implemented in the current project

No Python virtual environment, Gemini API integration, embedding model, or reranking model is implemented.

## How to use

Extract code.zip to inspect the files at their original paths. This milestone ZIP is a focused source selection, not an independently runnable application; imports may rely on other milestones. Use Full Project.zip at the top level to run the complete demo, following START-HERE.md.
