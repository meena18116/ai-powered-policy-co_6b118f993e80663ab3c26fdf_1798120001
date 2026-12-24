import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { FileText, Layers, Search, UploadCloud, CheckCircle2, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Chip, PageHeader } from "@/components/pg/ui";
import { DEPARTMENTS, POLICIES, chunksFor, type Policy } from "@/lib/pg-data";
import { useRole } from "@/components/pg/role";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/vault")({
  head: () => ({ meta: [{ title: "Policy Vault — PolicyGuard AI" }, { name: "description", content: "Indexed company policies, chunks and page references." }] }),
  component: Vault,
});

function Vault() {
  const { role } = useRole();
  const [policies, setPolicies] = useState<Policy[]>(POLICIES);
  const [q, setQ] = useState("");
  const [dept, setDept] = useState("All");
  const [open, setOpen] = useState<Policy | null>(null);
  const [drag, setDrag] = useState(false);
  const [upload, setUpload] = useState<{ name: string; pct: number } | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = (files: FileList | null) => {
    const f = files?.[0];
    if (!f) return;
    setUpload({ name: f.name, pct: 0 });
    let pct = 0;
    const iv = setInterval(() => {
      pct += 20; setUpload({ name: f.name, pct });
      if (pct >= 100) {
        clearInterval(iv);
        setPolicies((p) => [{ id: `u${Date.now()}`, title: f.name.replace(/\.[^.]+$/, ""), department: "IT & Security", status: "Review Needed", pages: 10, chunks: 36, updated: new Date().toISOString().slice(0, 10), version: "v1.0" }, ...p]);
        toast.success(`${f.name} indexed`, { description: "36 chunks embedded and ready for retrieval." });
        setTimeout(() => setUpload(null), 1200);
      }
    }, 350);
  };

  const list = policies.filter((p) => (dept === "All" || p.department === dept) && p.title.toLowerCase().includes(q.toLowerCase()));

  return (
    <div>
      <PageHeader title="Policy Vault" desc={`${policies.length} policies indexed · ${policies.reduce((a, p) => a + p.chunks, 0)} retrievable chunks`} />

      {role === "Admin" ? (
        <div onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)}
          onDrop={(e) => { e.preventDefault(); setDrag(false); handleFiles(e.dataTransfer.files); }}
          onClick={() => inputRef.current?.click()}
          className={cn("mb-8 cursor-pointer rounded-2xl border-2 border-dashed p-8 text-center transition-all",
            drag ? "scale-[1.01] border-primary bg-brand-soft" : "border-border bg-card hover:border-primary/40")}>
          <input ref={inputRef} type="file" accept=".pdf,.docx,.md,.txt" hidden onChange={(e) => handleFiles(e.target.files)} />
          {upload ? (
            <div className="mx-auto max-w-sm">
              <div className="flex items-center justify-center gap-2 text-sm font-medium">
                {upload.pct >= 100 ? <CheckCircle2 className="size-4 text-success" /> : <Loader2 className="size-4 animate-spin text-brand" />}
                {upload.pct >= 100 ? "Indexed" : upload.pct < 60 ? "Parsing" : "Embedding chunks"} — {upload.name}
              </div>
              <Progress value={upload.pct} className="mt-3" />
            </div>
          ) : (
            <>
              <UploadCloud className={cn("mx-auto size-9 transition-colors", drag ? "text-brand" : "text-muted-foreground")} />
              <p className="mt-3 font-medium">{drag ? "Drop to upload" : "Drag & drop a policy document"}</p>
              <p className="mt-1 text-sm text-muted-foreground">PDF, DOCX, Markdown or TXT · or click to browse</p>
            </>
          )}
        </div>
      ) : (
        <p className="mb-8 rounded-xl border border-border bg-muted px-4 py-3 text-sm text-muted-foreground">Switch to the Admin demo role to upload new policies.</p>
      )}

      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center">
        <div className="relative md:w-80">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search policies…" className="bg-card pl-9" />
        </div>
        <div className="flex flex-wrap gap-2">{["All", ...DEPARTMENTS].map((d) => <Chip key={d} active={dept === d} onClick={() => setDept(d)}>{d}</Chip>)}</div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {list.map((p) => (
          <button key={p.id} onClick={() => setOpen(p)} className="card-elevated group p-5 text-left transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg">
            <div className="flex items-start justify-between">
              <span className="grid size-10 place-items-center rounded-xl bg-brand-soft text-brand"><FileText className="size-5" /></span>
              <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-medium", p.status === "Active" ? "bg-success-soft text-success" : "bg-warning-soft text-warning")}>{p.status}</span>
            </div>
            <p className="mt-4 font-semibold leading-snug group-hover:text-brand">{p.title}</p>
            <p className="mt-1 text-xs text-muted-foreground">{p.department} · {p.version}</p>
            <div className="mt-5 grid grid-cols-3 gap-2 border-t border-border pt-4 text-xs">
              <div><p className="text-muted-foreground">Pages</p><p className="font-semibold">{p.pages}</p></div>
              <div><p className="text-muted-foreground">Chunks</p><p className="font-semibold">{p.chunks}</p></div>
              <div><p className="text-muted-foreground">Updated</p><p className="font-semibold">{p.updated.slice(5)}</p></div>
            </div>
          </button>
        ))}
        {list.length === 0 && <p className="col-span-full py-16 text-center text-sm text-muted-foreground">No policies match your search.</p>}
      </div>

      <Sheet open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <SheetContent className="w-full overflow-y-auto sm:max-w-lg">
          {open && (
            <>
              <SheetHeader>
                <SheetTitle>{open.title}</SheetTitle>
                <SheetDescription>{open.department} · {open.pages} pages · {open.chunks} chunks · updated {open.updated}</SheetDescription>
              </SheetHeader>
              <div className="space-y-3 px-4 pb-6">
                {chunksFor(open).map((c) => (
                  <div key={c.id} className="rounded-xl border border-border p-4 transition-colors hover:bg-muted/50">
                    <div className="flex items-center justify-between text-xs">
                      <span className="flex items-center gap-1.5 font-medium"><Layers className="size-3.5 text-brand" />{c.section}</span>
                      <span className="rounded-md bg-muted px-2 py-0.5 text-muted-foreground">p. {c.page} · {c.tokens} tok</span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.text}</p>
                  </div>
                ))}
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
