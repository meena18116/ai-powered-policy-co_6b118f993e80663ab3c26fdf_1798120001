import { Link } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";
import { useRole } from "./role";
import { cn } from "@/lib/utils";

const TABS = [
  { to: "/", label: "Compliance Studio" },
  { to: "/vault", label: "Policy Vault" },
  { to: "/audit", label: "Audit & Approvals" },
  { to: "/batch", label: "Batch Check" },
  { to: "/benchmarks", label: "RAG Benchmarks" },
] as const;

export function TopBar() {
  const { role, setRole } = useRole();
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-card/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-6">
        <Link to="/" className="flex shrink-0 items-center gap-2">
          <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground shadow-sm"><ShieldCheck className="size-4.5" /></span>
          <span className="font-semibold tracking-tight">PolicyGuard <span className="text-brand">AI</span></span>
        </Link>
        <nav className="hidden flex-1 items-center gap-1 overflow-x-auto lg:flex">
          {TABS.map((t) => (
            <Link key={t.to} to={t.to} activeOptions={{ exact: true }}
              className="relative whitespace-nowrap rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground data-[status=active]:font-medium data-[status=active]:text-foreground">
              {t.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex shrink-0 items-center gap-3">
          <div className="hidden items-center gap-2 rounded-full border border-success/25 xl:flex bg-success-soft px-3 py-1 text-xs font-medium text-success">
            <span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60" /><span className="relative size-2 rounded-full bg-success" /></span>
            RAG Online
          </div>
          <div className="flex items-center gap-1 rounded-lg border border-border bg-muted p-0.5 text-xs">
            <span className="px-2 text-muted-foreground">Demo Role</span>
            {(["Admin", "Employee"] as const).map((r) => (
              <button key={r} onClick={() => setRole(r)}
                className={cn("rounded-md px-2.5 py-1 transition-all", role === r ? "bg-card font-medium text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground")}>{r}</button>
            ))}
          </div>
        </div>
      </div>
      <nav className="flex gap-1 overflow-x-auto border-t border-border px-4 py-2 lg:hidden">
        {TABS.map((t) => (
          <Link key={t.to} to={t.to} activeOptions={{ exact: true }}
            className="whitespace-nowrap rounded-md px-3 py-1.5 text-sm text-muted-foreground data-[status=active]:bg-muted data-[status=active]:font-medium data-[status=active]:text-foreground">{t.label}</Link>
        ))}
      </nav>
    </header>
  );
}
