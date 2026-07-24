import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/Layout";
import { Clock, Award, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/courses")({
  head: () => ({
    meta: [
      { title: "Courses — Mentora Global" },
      { name: "description", content: "Explore industry-aligned courses across cloud, cybersecurity, data, AI, and full-stack development with hands-on labs and certifications." },
      { property: "og:title", content: "Courses at Mentora Global" },
      { property: "og:description", content: "Career-ready courses across cloud, cybersecurity, data and development." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Courses,
});

const catalog = [
  { cat: "Cloud & DevOps", title: "AWS Certified Solutions Architect", weeks: 10, level: "Intermediate", cert: "AWS SAA-C03" },
  { cat: "Cloud & DevOps", title: "Microsoft Azure Administrator", weeks: 8, level: "Intermediate", cert: "AZ-104" },
  { cat: "Cloud & DevOps", title: "Kubernetes for Practitioners", weeks: 6, level: "Advanced", cert: "CKA" },
  { cat: "Cybersecurity", title: "CompTIA Security+", weeks: 8, level: "Beginner", cert: "SY0-701" },
  { cat: "Cybersecurity", title: "Certified Ethical Hacker (CEH)", weeks: 10, level: "Intermediate", cert: "CEH v12" },
  { cat: "Cybersecurity", title: "CISSP Bootcamp", weeks: 12, level: "Advanced", cert: "CISSP" },
  { cat: "Data & AI", title: "Python for Data Analytics", weeks: 8, level: "Beginner", cert: "Mentora Certificate" },
  { cat: "Data & AI", title: "Machine Learning Foundations", weeks: 10, level: "Intermediate", cert: "Mentora Certificate" },
  { cat: "Development", title: "Full-Stack MERN Developer", weeks: 14, level: "Beginner→Adv", cert: "Mentora Certificate" },
  { cat: "Development", title: "Java Enterprise Developer", weeks: 12, level: "Intermediate", cert: "Mentora Certificate" },
];

function Courses() {
  const cats = Array.from(new Set(catalog.map((c) => c.cat)));
  return (
    <SiteLayout>
      <PageHero eyebrow="Courses" title="Career-ready programs, built with industry." subtitle="Choose from certification tracks and full-stack learning paths — each with mentorship, labs and career support." />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {cats.map((cat) => (
          <div key={cat} className="mb-16">
            <h2 className="text-2xl font-bold tracking-tight">{cat}</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {catalog.filter((c) => c.cat === cat).map((c) => (
                <div key={c.title} className="group flex flex-col rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)] transition hover:-translate-y-1 hover:border-primary/40">
                  <span className="inline-flex w-fit items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">{c.level}</span>
                  <h3 className="mt-3 text-lg font-semibold">{c.title}</h3>
                  <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {c.weeks} weeks</span>
                    <span className="inline-flex items-center gap-1"><Award className="h-3.5 w-3.5" /> {c.cert}</span>
                  </div>
                  <Link to="/enquiry" className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                    Enroll / Enquire <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>
    </SiteLayout>
  );
}
