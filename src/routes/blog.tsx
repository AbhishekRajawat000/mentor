import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/Layout";
import { Calendar, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog — Mentora Global" },
      { name: "description", content: "Insights on careers in cloud, cybersecurity, data and AI — from Mentora Global's instructors and community." },
      { property: "og:title", content: "Mentora Global Blog" },
      { property: "og:description", content: "Career insights on cloud, security, data and AI." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Blog,
});

const posts = [
  { title: "How to choose your first cloud certification in 2026", date: "Jul 18, 2026", cat: "Cloud", excerpt: "AWS, Azure or GCP — a practical framework to pick the certification that best matches your career goal." },
  { title: "Cybersecurity career paths: from analyst to architect", date: "Jul 4, 2026", cat: "Security", excerpt: "A roadmap through defensive, offensive and governance tracks with the certifications that unlock each stage." },
  { title: "Why hands-on labs beat lecture-only learning", date: "Jun 22, 2026", cat: "Learning", excerpt: "The science and the practice — how deliberate, applied work builds durable engineering skill." },
  { title: "Building an internal upskilling program that works", date: "Jun 10, 2026", cat: "Corporate", excerpt: "Lessons from L&D leaders on designing training that moves the metrics that matter." },
  { title: "Data or AI? A learner's guide to picking a track", date: "May 30, 2026", cat: "Data & AI", excerpt: "Where these fields overlap, where they diverge, and how to plan your first 12 months." },
  { title: "Interview prep that actually gets you hired", date: "May 15, 2026", cat: "Careers", excerpt: "A structured practice plan built by hiring managers who've conducted thousands of interviews." },
];

function Blog() {
  return (
    <SiteLayout>
      <PageHero eyebrow="Insights" title="Learning, careers and the tech industry." subtitle="Perspectives from our instructors, alumni and enterprise partners." />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <article key={p.title} className="group flex flex-col rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)] transition hover:-translate-y-1 hover:border-primary/40">
              <span className="inline-flex w-fit items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">{p.cat}</span>
              <h2 className="mt-3 text-lg font-semibold leading-snug">{p.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{p.excerpt}</p>
              <div className="mt-6 flex items-center justify-between text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {p.date}</span>
                <span className="inline-flex items-center gap-1 font-semibold text-primary">Read <ArrowRight className="h-3.5 w-3.5" /></span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
