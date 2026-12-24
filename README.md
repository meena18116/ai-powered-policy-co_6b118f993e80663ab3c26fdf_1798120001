# Milestone 4: Frontend and user experience

## Included code

All five screen files, shared navigation, demo role switcher, reusable UI, theme styles, and icon.

These are unchanged files from the existing frontend demo, grouped by relevance to this milestone. Shared files appear in multiple milestones because they support more than one feature.

## File map

- `public/favicon.ico` — Supporting source/configuration file; original path preserved.
- `src/components/pg/TopBar.tsx` — Five-tab navigation and demo role switcher.
- `src/components/pg/role.tsx` — In-memory demo role context; not real sign-in or authorization.
- `src/components/pg/ui.tsx` — Shared verdict badges, risk styles, headers, KPI cards, and CSV helper.
- `src/components/ui/accordion.tsx` — Supporting source/configuration file; original path preserved.
- `src/components/ui/alert-dialog.tsx` — Supporting source/configuration file; original path preserved.
- `src/components/ui/alert.tsx` — Supporting source/configuration file; original path preserved.
- `src/components/ui/aspect-ratio.tsx` — Supporting source/configuration file; original path preserved.
- `src/components/ui/avatar.tsx` — Supporting source/configuration file; original path preserved.
- `src/components/ui/badge.tsx` — Supporting source/configuration file; original path preserved.
- `src/components/ui/breadcrumb.tsx` — Supporting source/configuration file; original path preserved.
- `src/components/ui/button.tsx` — Supporting source/configuration file; original path preserved.
- `src/components/ui/calendar.tsx` — Supporting source/configuration file; original path preserved.
- `src/components/ui/card.tsx` — Supporting source/configuration file; original path preserved.
- `src/components/ui/carousel.tsx` — Supporting source/configuration file; original path preserved.
- `src/components/ui/chart.tsx` — Supporting source/configuration file; original path preserved.
- `src/components/ui/checkbox.tsx` — Supporting source/configuration file; original path preserved.
- `src/components/ui/collapsible.tsx` — Supporting source/configuration file; original path preserved.
- `src/components/ui/command.tsx` — Supporting source/configuration file; original path preserved.
- `src/components/ui/context-menu.tsx` — Supporting source/configuration file; original path preserved.
- `src/components/ui/dialog.tsx` — Supporting source/configuration file; original path preserved.
- `src/components/ui/drawer.tsx` — Supporting source/configuration file; original path preserved.
- `src/components/ui/dropdown-menu.tsx` — Supporting source/configuration file; original path preserved.
- `src/components/ui/form.tsx` — Supporting source/configuration file; original path preserved.
- `src/components/ui/hover-card.tsx` — Supporting source/configuration file; original path preserved.
- `src/components/ui/input-otp.tsx` — Supporting source/configuration file; original path preserved.
- `src/components/ui/input.tsx` — Supporting source/configuration file; original path preserved.
- `src/components/ui/label.tsx` — Supporting source/configuration file; original path preserved.
- `src/components/ui/menubar.tsx` — Supporting source/configuration file; original path preserved.
- `src/components/ui/navigation-menu.tsx` — Supporting source/configuration file; original path preserved.
- `src/components/ui/pagination.tsx` — Supporting source/configuration file; original path preserved.
- `src/components/ui/popover.tsx` — Supporting source/configuration file; original path preserved.
- `src/components/ui/progress.tsx` — Supporting source/configuration file; original path preserved.
- `src/components/ui/radio-group.tsx` — Supporting source/configuration file; original path preserved.
- `src/components/ui/resizable.tsx` — Supporting source/configuration file; original path preserved.
- `src/components/ui/scroll-area.tsx` — Supporting source/configuration file; original path preserved.
- `src/components/ui/select.tsx` — Supporting source/configuration file; original path preserved.
- `src/components/ui/separator.tsx` — Supporting source/configuration file; original path preserved.
- `src/components/ui/sheet.tsx` — Supporting source/configuration file; original path preserved.
- `src/components/ui/sidebar.tsx` — Supporting source/configuration file; original path preserved.
- `src/components/ui/skeleton.tsx` — Supporting source/configuration file; original path preserved.
- `src/components/ui/slider.tsx` — Supporting source/configuration file; original path preserved.
- `src/components/ui/sonner.tsx` — Supporting source/configuration file; original path preserved.
- `src/components/ui/switch.tsx` — Supporting source/configuration file; original path preserved.
- `src/components/ui/table.tsx` — Supporting source/configuration file; original path preserved.
- `src/components/ui/tabs.tsx` — Supporting source/configuration file; original path preserved.
- `src/components/ui/textarea.tsx` — Supporting source/configuration file; original path preserved.
- `src/components/ui/toggle-group.tsx` — Supporting source/configuration file; original path preserved.
- `src/components/ui/toggle.tsx` — Supporting source/configuration file; original path preserved.
- `src/components/ui/tooltip.tsx` — Supporting source/configuration file; original path preserved.
- `src/hooks/use-mobile.tsx` — Supporting source/configuration file; original path preserved.
- `src/lib/pg-data.ts` — Shared sample policies, generated chunks, keyword-based assessment function, citations, audit records, and benchmark cases. See POLICIES/chunksFor for M2, assess/Assessment for M3, and BENCH for M5.
- `src/lib/utils.ts` — Shared class-name helper.
- `src/routes/__root.tsx` — Shared application shell, providers, styles, and notifications.
- `src/routes/audit.tsx` — Audit table, detail drawer, and demo approval actions.
- `src/routes/batch.tsx` — Batch input, demo assessments, progress, results, and CSV export.
- `src/routes/benchmarks.tsx` — Charts and metrics computed from pre-filled sample benchmark data.
- `src/routes/index.tsx` — Single-proposal assessment screen, simulated progress, results, and evidence.
- `src/routes/vault.tsx` — Policy upload feedback, policy search/grid, and chunk drawer.
- `src/styles.css` — Light theme, typography, and shared styles.

## Not implemented in the current project

This is the existing light-theme React/TanStack interface, not the dark Streamlit application specified by the uploaded milestone brief. About-page and eight-stage pipeline requirements are not implemented as separate features here.

## How to use

Extract code.zip to inspect the files at their original paths. This milestone ZIP is a focused source selection, not an independently runnable application; imports may rely on other milestones. Use Full Project.zip at the top level to run the complete demo, following START-HERE.md.
