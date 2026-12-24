import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useRef, useState } from "react";
import { Download, FileUp, Loader2, Play, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PageHeader, VerdictBadge, downloadCsv, riskClass } from "@/components/pg/ui";
import { assess, type Assessment } from "@/lib/pg-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/batch")({
  head: () => ({ meta: [{ title: "Batch Check — PolicyGuard AI" }, { name: "description", content: "Run compliance checks on many proposals at once." }] }),
  component: Batch,
});

const EXAMPLE = `Work from Bali for 6 weeks on my company laptop
Share client contracts via personal Dropbox
Business class flight to Tokyo, $4,800
Export customer email list for Mailchimp newsletter
Host a team offsite lunch for 10 people`;

function Batch() {
  const [raw, setRaw] = useState("");
  const [results, setResults] = useState<(Assessment & { text: string })[]>([]);
  const [progress, setProgress] = useState<number | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const items = useMemo(() => raw.split("\n").map((l) => l.trim()).filter(Boolean), [raw]);

  const onCsv = async (f?: File) => {
    if (!f) return;
    const lines = (await f.text()).split(/\r?\n/).map((l) => (l.split(",")[0] ?? "").replace(/^"|"$/g, "").trim()).filter(Boolean);
    if (/proposal/i.test(lines[0] ?? "")) lines.shift();
    setRaw(lines.join("\n"));
    toast.success(`Loaded ${lines.length} proposals from ${f.name}`);
  };

  const run = () => {
    setResults([]); setProgress(0);
    items.forEach((t, i) => setTimeout(() => {
      setResults((r) => [...r, { ...assess(t), text: t }]);
      setProgress(((i + 1) / items.length) * 100);
      if (i === items.length - 1) setTimeout(() => setProgress(null), 600);
    }, 500 * (i + 1)));
  };

  const running = progress !== null && progress < 100;
  const counts = { c: results.filter((r) => r.verdict === "Compliant").length, n: results.filter((r) => r.verdict === "Non-Compliant").length, a: results.filter((r) => r.verdict === "Requires Approval").length };

  return (
    <div>
      <PageHeader title="Batch Check" desc="Paste proposals one per line, or upload a CSV with a proposal column." />
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="card-elevated p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Input</h2>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" onClick={() => setRaw(EXAMPLE)}>Load example</Button>
              <Button variant="outline" size="sm" onClick={() => fileRef.current?.click()}><FileUp />Upload CSV</Button>
              <input ref={fileRef} type="file" accept=".csv,.txt" hidden onChange={(e) => onCsv(e.target.files?.[0])} />
            </div>
          </div>
          <Textarea value={raw} onChange={(e) => setRaw(e.target.value)} placeholder={"One proposal per line…"} aria-label="Proposals" className="mt-4 min-h-64 bg-background font-mono text-sm" />
          <div className="mt-4 flex items-center justify-between">
            <span className="text-sm text-muted-foreground">{items.length} proposals parsed</span>
            <Button disabled={!items.length || running} onClick={run}>{running ? <Loader2 className="animate-spin" /> : <Play />}Run batch check</Button>
          </div>
        </div>
        <div className="card-elevated p-6">
          <h2 className="font-semibold">Preview</h2>
          {items.length ? (
            <ol className="mt-4 max-h-80 space-y-2 overflow-y-auto">
              {items.map((t, i) => (
                <li key={i} className="group flex items-center gap-3 rounded-lg border border-border px-3 py-2 text-sm">
                  <span className="grid size-6 shrink-0 place-items-center rounded-md bg-muted text-xs text-muted-foreground">{i + 1}</span>
                  <span className="min-w-0 flex-1 truncate">{t}</span>
                  <button aria-label="Remove" onClick={() => setRaw(items.filter((_, j) => j !== i).join("\n"))} className="text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 hover:text-danger"><Trash2 className="size-4" /></button>
                </li>
              ))}
            </ol>
          ) : <p className="mt-16 text-center text-sm text-muted-foreground">Parsed proposals will appear here.</p>}
        </div>
      </div>

      {(progress !== null || results.length > 0) && (
        <section className="mt-10">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <h2 className="mr-2 text-lg font-semibold">Results</h2>
              <span className="rounded-full bg-success-soft px-2.5 py-0.5 text-success">{counts.c} compliant</span>
              <span className="rounded-full bg-danger-soft px-2.5 py-0.5 text-danger">{counts.n} non-compliant</span>
              <span className="rounded-full bg-warning-soft px-2.5 py-0.5 text-warning">{counts.a} need approval</span>
            </div>
            <Button variant="outline" disabled={running || !results.length} onClick={() => downloadCsv("policyguard-batch.csv", [["#", "Proposal", "Verdict", "Risk", "Department", "Top citation"], ...results.map((r, i) => [i + 1, r.text, r.verdict, r.risk, r.department, `${r.citations[0]?.policy} p.${r.citations[0]?.page}`])])}><Download />Export CSV</Button>
          </div>
          {progress !== null && <Progress value={progress} className="mb-4" />}
          <div className="card-elevated overflow-hidden">
            <Table>
              <TableHeader><TableRow className="bg-muted/50"><TableHead className="pl-5">#</TableHead><TableHead>Proposal</TableHead><TableHead>Verdict</TableHead><TableHead>Risk</TableHead><TableHead className="pr-5">Top citation</TableHead></TableRow></TableHeader>
              <TableBody>
                {results.map((r, i) => (
                  <TableRow key={i} className={cn("animate-in fade-in", r.verdict === "Non-Compliant" ? "bg-danger-soft/40" : r.verdict === "Requires Approval" ? "bg-warning-soft/40" : "")}>
                    <TableCell className="pl-5 text-muted-foreground">{i + 1}</TableCell>
                    <TableCell className="max-w-md truncate">{r.text}</TableCell>
                    <TableCell><VerdictBadge verdict={r.verdict} /></TableCell>
                    <TableCell><span className={cn("rounded-md px-2 py-0.5 text-xs font-semibold", riskClass(r.risk))}>{r.risk}</span></TableCell>
                    <TableCell className="pr-5 text-muted-foreground">{r.citations[0]?.policy} · p.{r.citations[0]?.page}</TableCell>
                  </TableRow>
                ))}
                {running && <TableRow><TableCell colSpan={5} className="pl-5 text-muted-foreground"><Loader2 className="mr-2 inline size-4 animate-spin" />Checking {results.length + 1} of {items.length}…</TableCell></TableRow>}
              </TableBody>
            </Table>
          </div>
        </section>
      )}
    </div>
  );
}
