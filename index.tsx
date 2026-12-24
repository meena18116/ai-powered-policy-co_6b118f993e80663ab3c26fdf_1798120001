import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, FileText, Loader2, Sparkles, ArrowRight, Copy, Send, Wand2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Chip, riskClass, verdictStyle } from "@/components/pg/ui";
import { DEPARTMENTS, SAMPLES, assess, type Assessment } from "@/lib/pg-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Compliance Studio — PolicyGuard AI" }, { name: "description", content: "Check any proposal against company policy in seconds." }] }),
  component: Studio,
});

const STEPS = ["Indexing Query", "Retrieving Clauses", "Reranking Evidence", "Evaluating Rules"];
const MAX = 1500;

function Studio() {
  const [dept, setDept] = useState("All Policies");
  const [text, setText] = useState("");
  const [step, setStep] = useState(-1);
  const [result, setResult] = useState<Assessment | null>(null);
  const [openCite, setOpenCite] = useState<number | null>(0);
  const running = step >= 0 && step < STEPS.length;

  const run = (input = text) => {
    if (!input.trim()) return;
    setResult(null); setStep(0);
    STEPS.forEach((_, i) => setTimeout(() => setStep(i + 1), 650 * (i + 1)));
    setTimeout(() => { setResult(assess(input)); setOpenCite(0); }, 650 * STEPS.length + 100);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <section className="card-elevated flex flex-col p-6">
        <h1 className="text-xl font-semibold tracking-tight">Compliance Studio</h1>
        <p className="mt-1 text-sm text-muted-foreground">Describe what you want to do. We'll check it against every indexed policy.</p>

        <p className="mt-6 text-xs font-medium uppercase tracking-wider text-muted-foreground">Policy scope</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {["All Policies", ...DEPARTMENTS].map((d) => <Chip key={d} active={dept === d} onClick={() => setDept(d)}>{d}</Chip>)}
        </div>

        <div className="relative mt-6">
          <Textarea value={text} onChange={(e) => setText(e.target.value.slice(0, MAX))} aria-label="Proposal"
            placeholder="e.g. I'd like to work remotely from Portugal for 5 weeks this spring…"
            className="min-h-52 resize-none rounded-xl bg-background p-4 text-[15px] leading-relaxed" />
          <span className="absolute bottom-3 right-4 text-xs text-muted-foreground">{text.length} / {MAX}</span>
        </div>

        <p className="mt-5 text-xs font-medium uppercase tracking-wider text-muted-foreground">Try a sample</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {SAMPLES.map((s) => (
            <button key={s.label} onClick={() => setText(s.text)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-border bg-background px-3 py-1.5 text-sm text-muted-foreground transition-all hover:border-primary/50 hover:bg-brand-soft hover:text-brand">
              <Sparkles className="size-3.5" />{s.label}
            </button>
          ))}
        </div>

        <Button size="lg" className="mt-6 h-12 text-base shadow-md" disabled={!text.trim() || running} onClick={() => run()}>
          {running ? <Loader2 className="animate-spin" /> : <Wand2 />} Run Compliance Check
        </Button>

        {step >= 0 && (
          <ol className="mt-6 grid grid-cols-4 gap-2">
            {STEPS.map((s, i) => {
              const done = step > i, active = step === i;
              return (
                <li key={s} className="flex flex-col items-center gap-2 text-center">
                  <span className={cn("grid size-8 place-items-center rounded-full border text-xs font-medium transition-all",
                    done ? "border-success bg-success text-primary-foreground" : active ? "border-primary bg-brand-soft text-brand" : "border-border text-muted-foreground")}>
                    {done ? <Check className="size-4" /> : active ? <Loader2 className="size-4 animate-spin" /> : i + 1}
                  </span>
                  <span className={cn("text-[11px] leading-tight", done || active ? "text-foreground" : "text-muted-foreground")}>{s}</span>
                </li>
              );
            })}
          </ol>
        )}
      </section>

      <section className="min-w-0">
        {running ? <ResultSkeleton /> : result ? (
          <Result r={result} openCite={openCite} setOpenCite={setOpenCite} />
        ) : (
          <div className="card-elevated flex h-full min-h-[520px] flex-col items-center justify-center p-10 text-center">
            <span className="grid size-14 place-items-center rounded-2xl bg-brand-soft text-brand"><FileText className="size-6" /></span>
            <h2 className="mt-5 text-lg font-semibold">No assessment yet</h2>
            <p className="mt-1 max-w-sm text-sm text-muted-foreground">Write a proposal or pick a sample. Your verdict, risk score and cited policy clauses will appear here.</p>
            <div className="mt-8 grid w-full max-w-md gap-2">
              {SAMPLES.slice(0, 3).map((s) => (
                <button key={s.label} onClick={() => { setText(s.text); run(s.text); }}
                  className="group flex items-center justify-between rounded-xl border border-border bg-background px-4 py-3 text-left text-sm transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md">
                  {s.label}<ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-brand" />
                </button>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

function ResultSkeleton() {
  return (
    <div className="card-elevated space-y-5 p-6">
      <Skeleton className="h-20 w-full rounded-xl" />
      <Skeleton className="h-4 w-3/4" /><Skeleton className="h-4 w-2/3" />
      {[0, 1, 2].map((i) => <Skeleton key={i} className="h-24 w-full rounded-xl" />)}
    </div>
  );
}

function Result({ r, openCite, setOpenCite }: { r: Assessment; openCite: number | null; setOpenCite: (n: number | null) => void }) {
  const s = verdictStyle[r.verdict];
  const Icon = s.icon;
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className={cn("flex items-center gap-4 rounded-2xl border p-5", s.banner)}>
        <Icon className="size-9 shrink-0" />
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium uppercase tracking-wider opacity-80">Verdict · {r.department}</p>
          <p className="text-2xl font-semibold tracking-tight">{r.verdict}</p>
        </div>
        <div className={cn("shrink-0 rounded-xl px-4 py-2 text-center", riskClass(r.risk))}>
          <p className="text-[10px] font-medium uppercase tracking-wider">Risk</p>
          <p className="text-2xl font-bold leading-none">{r.risk}</p>
        </div>
      </div>

      <div className="card-elevated p-6">
        <h3 className="text-sm font-semibold">Reasoning</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{r.reasoning}</p>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-semibold">Policy citations <span className="font-normal text-muted-foreground">({r.citations.length})</span></h3>
        <div className="space-y-3">
          {r.citations.map((c, i) => (
            <button key={i} onClick={() => setOpenCite(openCite === i ? null : i)}
              className={cn("card-elevated block w-full p-4 text-left transition-all hover:border-primary/40", openCite === i && "border-primary/50 ring-2 ring-primary/10")}>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate font-medium">{c.policy}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">Page {c.page} · {c.section}</p>
                </div>
                <span className="shrink-0 rounded-full bg-brand-soft px-2.5 py-0.5 text-xs font-semibold text-brand">{c.match}% match</span>
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-primary" style={{ width: `${c.match}%` }} /></div>
              {openCite === i && <blockquote className="mt-3 border-l-2 border-primary pl-3 text-sm italic leading-relaxed text-foreground/80">"{c.text}"</blockquote>}
            </button>
          ))}
        </div>
      </div>

      <Tabs defaultValue="rewrite" className="card-elevated p-6">
        <TabsList><TabsTrigger value="rewrite">Suggested Compliant Rewrite</TabsTrigger><TabsTrigger value="escalation">Escalation Note</TabsTrigger></TabsList>
        <TabsContent value="rewrite" className="mt-4">
          <p className="rounded-xl bg-success-soft p-4 text-sm leading-relaxed">{r.rewrite}</p>
          <Button variant="outline" size="sm" className="mt-3" onClick={() => { navigator.clipboard?.writeText(r.rewrite); toast.success("Rewrite copied"); }}><Copy /> Copy</Button>
        </TabsContent>
        <TabsContent value="escalation" className="mt-4">
          <p className="rounded-xl bg-warning-soft p-4 text-sm leading-relaxed">{r.escalation}</p>
          <Button variant="outline" size="sm" className="mt-3" onClick={() => toast.success("Escalation sent to approver queue")}><Send /> Send for approval</Button>
        </TabsContent>
      </Tabs>
    </div>
  );
}
