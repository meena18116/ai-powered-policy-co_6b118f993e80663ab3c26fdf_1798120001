# Milestone 3: Retrieval, reranking and assessment

## Included code

Demo assessment function, assessment and citation types, single-proposal progress display, citation/rewrite/escalation display, and batch assessment UI.

These are unchanged files from the existing frontend demo, grouped by relevance to this milestone. Shared files appear in multiple milestones because they support more than one feature.

## File map

- `src/components/pg/ui.tsx` — Shared verdict badges, risk styles, headers, KPI cards, and CSV helper.
- `src/components/ui/button.tsx` — Supporting source/configuration file; original path preserved.
- `src/components/ui/progress.tsx` — Supporting source/configuration file; original path preserved.
- `src/components/ui/skeleton.tsx` — Supporting source/configuration file; original path preserved.
- `src/components/ui/table.tsx` — Supporting source/configuration file; original path preserved.
- `src/components/ui/tabs.tsx` — Supporting source/configuration file; original path preserved.
- `src/components/ui/textarea.tsx` — Supporting source/configuration file; original path preserved.
- `src/lib/pg-data.ts` — Shared sample policies, generated chunks, keyword-based assessment function, citations, audit records, and benchmark cases. See POLICIES/chunksFor for M2, assess/Assessment for M3, and BENCH for M5.
- `src/lib/utils.ts` — Shared class-name helper.
- `src/routes/batch.tsx` — Batch input, demo assessments, progress, results, and CSV export.
- `src/routes/index.tsx` — Single-proposal assessment screen, simulated progress, results, and evidence.

## Not implemented in the current project

The assess function in pg-data.ts selects preset responses by keywords. Retrieval, reranking, progress stages, and citations are demo data/displays, not a real Gemini RAG pipeline.

## How to use

Extract code.zip to inspect the files at their original paths. This milestone ZIP is a focused source selection, not an independently runnable application; imports may rely on other milestones. Use Full Project.zip at the top level to run the complete demo, following START-HERE.md.
