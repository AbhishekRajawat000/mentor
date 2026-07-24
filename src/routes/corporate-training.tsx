import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/Layout";
import corpImg from "@/assets/corporate.jpg";
import { Building2, BarChart3, ShieldCheck, Rocket, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/corporate-training")({
  head: () => ({
    meta: [
      { title: "Corporate Training — Mentora Global" },
      { name: "description", content: "Custom corporate training programs, dedicated cohorts and reporting dashboards to upskill your teams at scale." },
      { property: "og:title", content: "Corporate Training — Mentora Global" },
      { property: "og:description", content: "Custom cohorts and enterprise learning at scale." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Corporate,
});

function Corporate() {
  return (
    <SiteLayout>
      <PageHero eyebrow="For enterprises" title="Upskill your teams. At any scale." subtitle="Custom cohorts, private instructors, dedicated success managers and reporting dashboards for organizations of every size." />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <img src={corpImg} alt="Corporate training in modern office" width={1400} height={900} loading="lazy" className="rounded-2xl border border-border shadow-[var(--shadow-elegant)]" />
          <div>
            <h2 className="text-3xl font-bold">A learning partner, not just a vendor.</h2>
            <p className="mt-4 text-muted-foreground">We work with L&D and engineering leaders to design training roadmaps that map to real business outcomes — from cloud migrations to security posture, data literacy and modern engineering practices.</p>
            <ul className="mt-6 space-y-3 text-sm">
              {[
                "Skills-gap assessment & custom curriculum design",
                "Private live cohorts, on-demand libraries or hybrid",
                "Hands-on labs, capstone projects and certification prep",
                "Learning dashboards with progress and outcome analytics",
              ].map((li) => (
                <li key={li} className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span className="text-foreground/90">{li}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-md bg-[image:var(--gradient-primary)] px-5 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-elegant)]">
                Request a proposal <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-20 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Building2, t: "Enterprise-ready", d: "SSO, invoicing, MSA-friendly onboarding." },
            { icon: BarChart3, t: "Analytics dashboards", d: "Track engagement, skills growth and ROI." },
            { icon: ShieldCheck, t: "Certification aligned", d: "Prep tracks for major vendor certifications." },
            { icon: Rocket, t: "Fast to launch", d: "Kick off custom cohorts in as little as 2 weeks." },
          ].map((f) => (
            <div key={f.t} className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)]">
              <div className="grid h-11 w-11 place-items-center rounded-lg bg-[image:var(--gradient-primary)] text-primary-foreground">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{f.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.d}</p>
            </div>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
