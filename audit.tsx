import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Activity, AlertTriangle, CheckCircle2, Clock, XCircle, Check, MessageSquare, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Kpi, PageHeader, VerdictBadge, riskClass } from "@/components/pg/ui";
import { AUDIT, DEPARTMENTS, type AuditEntry } from "@/lib/pg-data";
import { useRole } from "@/components/pg/role";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/audit")({
  head: () => ({ meta: [{ title: "Audit & Approvals — PolicyGuard AI" }, { name: "description", content: "Audit log of compliance checks and the approval queue." }] }),
  component: Audit,
});

function Audit() {
  const { role } = useRole();
  const [rows, setRows] = useState(AUDIT);
  const [verdict, setVerdict] = useState("all");
  const [dept, setDept] = useState("all");
  const [sel, setSel] = useState<AuditEntry | null>(null);
  const [notes, setNotes] = useState<Record<string, string>>({});

  const list = rows.filter((r) => (verdict === "all" || r.verdict === verdict) && (dept === "all" || r.department === dept));
  const queue = rows.filter((r) => r.verdict === "Requires Approval" && r.status === "Pending");
  const decide = (id: string, status: AuditEntry["status"]) => {
    setRows((rs) => rs.map((r) => (r.id === id ? { ...r, status } : r)));
    toast.success(`${id}: ${status}`, { description: notes[id] || undefined });
  };

  return (
    <div>
      <PageHeader title="Audit & Approvals" desc="Every compliance check is logged with its evidence trail." />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <Kpi label="Checks this week" value="1,284" sub="+12% vs last week" icon={Activity} />
        <Kpi label="Compliant rate" value="71%" sub="912 of 1,284" icon={CheckCircle2} />
        <Kpi label="Violations blocked" value="187" sub="Avg risk 82" icon={XCircle} />
        <Kpi label="Pending approvals" value={String(queue.length)} sub="Median wait 3.2h" icon={Clock} />
      </div>

      <section className="mt-10">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-lg font-semibold">Audit log</h2>
          <div className="flex gap-3">
            <Select value={verdict} onValueChange={setVerdict}>
              <SelectTrigger className="w-44 bg-card"><SelectValue /></SelectTrigger>
              <SelectContent><SelectItem value="all">All verdicts</SelectItem>{["Compliant", "Non-Compliant", "Requires Approval"].map((v) => <SelectItem key={v} value={v}>{v}</SelectItem>)}</SelectContent>
            </Select>
            <Select value={dept} onValueChange={setDept}>
              <SelectTrigger className="w-44 bg-card"><SelectValue /></SelectTrigger>
              <SelectContent><SelectItem value="all">All departments</SelectItem>{DEPARTMENTS.map((v) => <SelectItem key={v} value={v}>{v}</SelectItem>)}</SelectContent>
            </Select>
          </div>
        </div>
        <div className="card-elevated overflow-hidden">
          <Table>
            <TableHeader><TableRow className="bg-muted/50"><TableHead className="pl-5">ID</TableHead><TableHead>Time</TableHead><TableHead>User</TableHead><TableHead>Proposal</TableHead><TableHead>Verdict</TableHead><TableHead>Risk</TableHead><TableHead className="pr-5">Status</TableHead></TableRow></TableHeader>
            <TableBody>
              {list.map((r) => (
                <TableRow key={r.id} onClick={() => setSel(r)} className="cursor-pointer">
                  <TableCell className="pl-5 font-mono text-xs">{r.id}</TableCell>
                  <TableCell className="whitespace-nowrap text-muted-foreground">{r.time}</TableCell>
                  <TableCell className="whitespace-nowrap">{r.user}</TableCell>
                  <TableCell className="max-w-xs truncate">{r.proposal}</TableCell>
                  <TableCell><VerdictBadge verdict={r.verdict} /></TableCell>
                  <TableCell><span className={cn("rounded-md px-2 py-0.5 text-xs font-semibold", riskClass(r.risk))}>{r.risk}</span></TableCell>
                  <TableCell className="pr-5 text-muted-foreground">{r.status}</TableCell>
                </TableRow>
              ))}
              {list.length === 0 && <TableRow><TableCell colSpan={7} className="py-12 text-center text-muted-foreground">No entries match these filters.</TableCell></TableRow>}
            </TableBody>
          </Table>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold"><AlertTriangle className="size-5 text-warning" />Approval Queue <span className="rounded-full bg-warning-soft px-2 text-sm text-warning">{queue.length}</span></h2>
        {queue.length === 0 ? (
          <div className="card-elevated p-10 text-center text-sm text-muted-foreground">All caught up — no items waiting for approval.</div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {queue.map((r) => (
              <div key={r.id} className="card-elevated flex flex-col p-5">
                <div className="flex items-center justify-between text-xs text-muted-foreground"><span className="font-mono">{r.id}</span><span>{r.time}</span></div>
                <p className="mt-3 font-medium leading-snug">{r.proposal}</p>
                <p className="mt-1 text-xs text-muted-foreground">{r.user} · {r.department} · risk {r.risk}</p>
                <Textarea placeholder="Add a note for the requester…" value={notes[r.id] ?? ""} onChange={(e) => setNotes({ ...notes, [r.id]: e.target.value })} className="mt-4 min-h-16 bg-background text-sm" disabled={role !== "Admin"} />
                {role === "Admin" ? (
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    <Button size="sm" className="bg-success text-primary-foreground hover:bg-success/90" onClick={() => decide(r.id, "Approved")}><Check />Approve</Button>
                    <Button size="sm" variant="outline" onClick={() => decide(r.id, "Changes Requested")}><MessageSquare />Changes</Button>
                    <Button size="sm" variant="outline" className="text-danger hover:bg-danger-soft hover:text-danger" onClick={() => decide(r.id, "Rejected")}><X />Reject</Button>
                  </div>
                ) : <p className="mt-4 text-xs text-muted-foreground">Only Admins can act on approvals.</p>}
              </div>
            ))}
          </div>
        )}
      </section>

      <Sheet open={!!sel} onOpenChange={(o) => !o && setSel(null)}>
        <SheetContent className="w-full sm:max-w-md">
          {sel && (
            <>
              <SheetHeader><SheetTitle>{sel.id}</SheetTitle><SheetDescription>{sel.time} · {sel.user}</SheetDescription></SheetHeader>
              <div className="space-y-5 px-4 text-sm">
                <div><p className="text-xs text-muted-foreground">Proposal</p><p className="mt-1 font-medium">{sel.proposal}</p></div>
                <div className="flex gap-6">
                  <div><p className="text-xs text-muted-foreground">Verdict</p><div className="mt-1"><VerdictBadge verdict={sel.verdict} /></div></div>
                  <div><p className="text-xs text-muted-foreground">Risk</p><p className={cn("mt-1 inline-block rounded-md px-2 font-semibold", riskClass(sel.risk))}>{sel.risk}</p></div>
                  <div><p className="text-xs text-muted-foreground">Status</p><p className="mt-1">{rows.find((r) => r.id === sel.id)?.status}</p></div>
                </div>
                <div><p className="text-xs text-muted-foreground">Department</p><p className="mt-1">{sel.department}</p></div>
                <div><p className="mb-2 text-xs text-muted-foreground">Evidence trail</p>
                  <ol className="space-y-2 border-l border-border pl-4">
                    {["Query indexed (24 tokens)", "Retrieved 12 clauses from 3 policies", "Reranked to top 3 (min score 0.71)", "Rule evaluation completed in 1.3s"].map((e) => <li key={e} className="text-muted-foreground">{e}</li>)}
                  </ol>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
