import type { Metadata } from "next";
import { services } from "@/lib/data/services";
import StarDivider from "@/components/ui/StarDivider";
import { notFound } from "next/navigation";

type Params = { params: { slug: string } };
export function generateStaticParams() {
  return services.map(s => ({ slug: s.slug }));
}
export function generateMetadata({ params }: Params): Metadata {
  const s = services.find(x => x.slug === params.slug);
  return {
    title: s ? `${s.title} • Services` : "Service",
    description: s?.summary
  };
}
export default function ServiceDetail({ params }: Params) {
  const s = services.find(x => x.slug === params.slug);
  if (!s) return notFound();
  return (
    <main className="container py-16">
      <h1 className="text-3xl md:text-4xl font-bold text-white">{s.title}</h1>
      <p className="mt-3 max-w-2xl text-zinc-300">{s.summary}</p>
      <StarDivider />
      <ul className="grid gap-3 text-zinc-300">
        {s.features.map((f,i)=>(<li key={i} className="rounded-xl border border-white/10 bg-white/[0.04] p-4">{f}</li>))}
      </ul>
      <div className="mt-10">
        <a href={`/contact?subject=${encodeURIComponent("Devis: "+s.title)}`} className="rounded-2xl bg-white/10 px-6 py-3 text-white hover:bg-white/20">
          Demander un devis {s.title}
        </a>
      </div>
    </main>
  );
}
