import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/Layout";
import { Target, Compass, HeartHandshake, Globe } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Mentora Global" },
      { name: "description", content: "Mentora Global's mission is to make world-class technology education accessible to learners and enterprises everywhere." },
      { property: "og:title", content: "About Mentora Global" },
      { property: "og:description", content: "Our mission, story and values." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

function About() {
  return (
    <SiteLayout>
      <PageHero eyebrow="About us" title="Building future-ready careers, worldwide." subtitle="We combine practitioner-led instruction, globally recognized certifications and modern learning experiences to help learners and organizations thrive." />
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold">Our story</h2>
            <p className="mt-4 text-muted-foreground">Mentora Global was founded by educators and technologists who saw a gap between traditional learning and the fast-moving demands of the tech industry. We built a platform focused on outcomes — pairing rigorous curriculum with mentorship, labs and career support.</p>
            <p className="mt-4 text-muted-foreground">Today we serve learners in more than 25 countries and partner with enterprises to upskill their teams at scale.</p>
          </div>
          <div>
            <h2 className="text-3xl font-bold">Our mission</h2>
            <p className="mt-4 text-muted-foreground">To make world-class technology education accessible, practical and career-transforming for every learner — from first-time students to seasoned professionals.</p>
          </div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Target, t: "Outcomes first", d: "Every course is designed around a measurable career outcome." },
            { icon: Compass, t: "Practitioner-led", d: "Taught by people who ship, defend and scale in the real world." },
            { icon: HeartHandshake, t: "Learner obsessed", d: "Support, mentorship and community from day one to job offer." },
            { icon: Globe, t: "Global standards", d: "Certification pathways aligned with globally trusted bodies." },
          ].map((v) => (
            <div key={v.t} className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)]">
              <div className="grid h-11 w-11 place-items-center rounded-lg bg-[image:var(--gradient-primary)] text-primary-foreground">
                <v.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{v.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{v.d}</p>
            </div>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
