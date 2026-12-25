import { CheckCircle2, AlertTriangle, XCircle } from "lucide-react";
import type { Verdict } from "@/lib/pg-data";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export const verdictStyle: Record<Verdict, { chip: string; banner: string; icon: typeof CheckCircle2 }> = {
  Compliant: { chip: "bg-success-soft text-success border-success/20", banner: "bg-success-soft border-success/30 text-success", icon: CheckCircle2 },
  "Non-Compliant": { chip: "bg-danger-soft text-danger border-danger/20", banner: "bg-danger-soft border-danger/30 text-danger", icon: XCircle },
  "Requires Approval": { chip: "bg-warning-soft text-warning border-warning/30", banner: "bg-warning-soft border-warning/40 text-warning", icon: AlertTriangle },
};

export function VerdictBadge({ verdict }: { verdict: Verdict }) {
  const s = verdictStyle[verdict];
  const Icon = s.icon;
  return (
    <span className={cn("inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-medium", s.chip)}>
      <Icon className="size-3.5" />{verdict}
    </span>
  );
}

export function riskClass(r: number) {
  return r >= 70 ? "bg-danger-soft text-danger" : r >= 35 ? "bg-warning-soft text-warning" : "bg-success-soft text-success";
}

export function PageHeader({ title, desc, action }: { title: string; desc: string; action?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">{title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
      </div>
      {action}
    </div>
  );
}

export function Kpi({ label, value, sub, icon: Icon }: { label: string; value: string; sub?: string; icon: typeof CheckCircle2 }) {
  return (
    <div className="card-elevated p-5 transition-shadow hover:shadow-lg">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{label}</p>
        <span className="rounded-lg bg-brand-soft p-2 text-brand"><Icon className="size-4" /></span>
      </div>
      <p className="mt-3 text-3xl font-semibold tracking-tight">{value}</p>
      {sub && <p className="mt-1 text-xs text-muted-foreground">{sub}</p>}
    </div>
  );
}

export function Chip({ active, onClick, children }: { active?: boolean; onClick?: () => void; children: ReactNode }) {
  return (
    <button type="button" onClick={onClick}
      className={cn("rounded-full border px-3.5 py-1.5 text-sm transition-all",
        active ? "border-primary bg-primary text-primary-foreground shadow-sm" : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground")}>
      {children}
    </button>
  );
}

export function downloadCsv(name: string, rows: (string | number)[][]) {
  const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  const a = document.createElement("a");
  a.href = url; a.download = name; a.click();
  URL.revokeObjectURL(url);
}
