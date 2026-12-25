import { createFileRoute } from "@tanstack/react-router";
import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Gauge, ListChecks, Target, Timer, Check, X } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Kpi, PageHeader, VerdictBadge } from "@/components/pg/ui";
import { BENCH, DEPARTMENTS } from "@/lib/pg-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/benchmarks")({
  head: () => ({ meta: [{ title: "RAG Benchmarks — PolicyGuard AI" }, { name: "description", content: "Retrieval and verdict accuracy benchmarks." }] }),
  component: Bench,
});

const COLORS: Record<string, string> = { Compliant: "var(--success)", "Non-Compliant": "var(--danger)", "Requires Approval": "var(--warning)" };

function Bench() {
  const correct = BENCH.filter((b) => b.expected === b.predicted).length;
  const acc = Math.round((correct / BENCH.length) * 100);
  const lat = (BENCH.reduce((a, b) => a + b.latency, 0) / BENCH.length).toFixed(2);
  const grounded = Math.round((BENCH.filter((b) => b.grounded).length / BENCH.length) * 100);
  const dist = Object.keys(COLORS).map((v) => ({ name: v, value: BENCH.filter((b) => b.predicted === v).length }));
  const depts = DEPARTMENTS.map((d) => {
    const rows = BENCH.filter((b) => b.dept === d);
    return { name: d.split(" ")[0], pass: Math.round((rows.filter((r) => r.expected === r.predicted).length / rows.length) * 100) };
  });

  return (
    <div>
      <PageHeader title="RAG Benchmarks" desc="Evaluation suite run on Dec 11, 2026 · retriever: hybrid BM25 + dense · reranker: cross-encoder" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <Kpi label="Overall Accuracy" value={`${acc}%`} sub={`${correct} of ${BENCH.length} correct`} icon={Target} />
        <Kpi label="Avg Latency" value={`${lat}s`} sub="p95 1.71s" icon={Timer} />
        <Kpi label="Total Test Cases" value={String(BENCH.length)} sub="4 departments" icon={ListChecks} />
        <Kpi label="Grounding Rate" value={`${grounded}%`} sub="Citations support verdict" icon={Gauge} />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="card-elevated p-6">
          <h2 className="font-semibold">Verdict distribution</h2>
          <div className="mt-4 flex items-center gap-6">
            <div className="h-56 min-w-0 flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={dist} dataKey="value" innerRadius={55} outerRadius={85} paddingAngle={3}>{dist.map((d) => <Cell key={d.name} fill={COLORS[d.name]} />)}</Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <ul className="space-y-3 text-sm">
              {dist.map((d) => <li key={d.name} className="flex items-center gap-2"><span className="size-3 rounded-sm" style={{ background: COLORS[d.name] }} />{d.name}<span className="ml-2 font-semibold">{d.value}</span></li>)}
            </ul>
          </div>
        </div>
        <div className="card-elevated p-6">
          <h2 className="font-semibold">Department pass rate</h2>
          <div className="mt-4 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={depts}>
                <CartesianGrid vertical={false} stroke="var(--border)" />
                <XAxis dataKey="name" tickLine={false} axisLine={false} fontSize={12} />
                <YAxis domain={[0, 100]} tickLine={false} axisLine={false} fontSize={12} unit="%" />
                <Tooltip cursor={{ fill: "var(--muted)" }} formatter={(v) => [`${v}%`, "Pass rate"]} />
                <Bar dataKey="pass" fill="var(--primary)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="card-elevated mt-8 overflow-hidden">
        <div className="p-6 pb-2"><h2 className="font-semibold">Evaluation test cases</h2></div>
        <Table>
          <TableHeader><TableRow className="bg-muted/50"><TableHead className="pl-6">ID</TableHead><TableHead>Query</TableHead><TableHead>Department</TableHead><TableHead>Expected</TableHead><TableHead>Predicted</TableHead><TableHead>Latency</TableHead><TableHead className="pr-6">Result</TableHead></TableRow></TableHeader>
          <TableBody>
            {BENCH.map((b) => {
              const ok = b.expected === b.predicted;
              return (
                <TableRow key={b.id}>
                  <TableCell className="pl-6 font-mono text-xs">{b.id}</TableCell>
                  <TableCell>{b.query}</TableCell>
                  <TableCell className="text-muted-foreground">{b.dept}</TableCell>
                  <TableCell><VerdictBadge verdict={b.expected} /></TableCell>
                  <TableCell><VerdictBadge verdict={b.predicted} /></TableCell>
                  <TableCell className="text-muted-foreground">{b.latency.toFixed(2)}s</TableCell>
                  <TableCell className="pr-6"><span className={cn("inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium", ok ? "bg-success-soft text-success" : "bg-danger-soft text-danger")}>{ok ? <Check className="size-3" /> : <X className="size-3" />}{ok ? "Pass" : "Fail"}</span></TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
