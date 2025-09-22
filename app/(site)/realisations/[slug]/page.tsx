import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cases } from "@/lib/data/cases";
import StarDivider from "@/components/ui/StarDivider";

type Params = { params: { slug: string } };
export function generateStaticParams() {
  return cases.map(c => ({ slug: c.slug }));
}
export function generateMetadata({ params }: Params): Metadata {
  const c = cases.find(x => x.slug === params.slug);
  return { title: c ? `${c.title} • Étude de cas` : "Étude de cas", description: c?.problem };
}
export default function CaseDetail({ params }: Params) {
  const c = cases.find(x => x.slug === params.slug);
  if (!c) return notFound();
  return (
    <main className="container py-16">
      <img src={c.cover} alt="" className="h-64 w-full rounded-2xl object-cover" />
      <h1 className="mt-6 text-3xl md:text-4xl font-bold text-white">{c.title}</h1>
      <p className="mt-2 text-sm uppercase tracking-wide text-brand-300">{c.tag}</p>
      <StarDivider />
      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2">
          <h2 className="text-xl font-semibold text-white">Problème</h2>
          <p className="mt-2 text-zinc-300">{c.problem}</p>
          <h2 className="mt-6 text-xl font-semibold text-white">Solution</h2>
          <ul className="mt-2 grid gap-2 text-zinc-300">{c.solution.map((s,i)=>(<li key={i} className="rounded-xl border border-white/10 bg-white/[0.04] p-3">{s}</li>))}</ul>
        </div>
        <aside>
          <h3 className="text-white font-semibold">KPI</h3>
          <ul className="mt-2 grid gap-2">{c.kpis.map((k,i)=>(<li key={i} className="rounded-xl border border-white/10 bg-white/[0.04] p-3 flex items-center justify-between"><span className="text-zinc-300">{k.label}</span><span className="font-semibold text-white">{k.value}</span></li>))}</ul>
          <a href="/contact" className="mt-4 inline-flex w-full items-center justify-center rounded-2xl bg-white/10 px-4 py-2 text-white hover:bg-white/20">Lancer un projet similaire</a>
        </aside>
      </div>
    </main>
  );
}
