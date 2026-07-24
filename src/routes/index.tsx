import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import heroImg from "@/assets/hero.jpg";
import { ArrowRight, BookOpen, Building2, Award, Users, Sparkles, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mentora Global — Learn. Certify. Grow." },
      { name: "description", content: "Mentora Global delivers career-focused technology training, certifications and corporate learning programs for students and professionals worldwide." },
      { property: "og:title", content: "Mentora Global — Learn. Certify. Grow." },
      { property: "og:description", content: "Mentora Global delivers career-focused technology training, certifications and corporate learning programs for students and professionals worldwide." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[image:var(--gradient-soft)]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-semibold text-primary">
              <Sparkles className="h-3.5 w-3.5" /> New cohorts open every month
            </span>
            <h1 className="mt-5 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Learn skills that get you <span className="bg-[image:var(--gradient-primary)] bg-clip-text text-transparent">certified & hired</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">
              Mentora Global offers industry-aligned technology training, hands-on labs, and globally recognized certifications for students and enterprise teams.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/courses"
                className="inline-flex items-center gap-2 rounded-md bg-[image:var(--gradient-primary)] px-5 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-elegant)] transition-transform hover:scale-[1.02]"
              >
                Explore Courses <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/enquiry"
                className="inline-flex items-center gap-2 rounded-md border border-primary/30 bg-background px-5 py-3 text-sm font-semibold text-primary hover:bg-secondary"
              >
                Talk to an Advisor
              </Link>
            </div>
            <dl className="mt-10 grid max-w-md grid-cols-3 gap-6">
              {[
                { k: "25k+", v: "Learners" },
                { k: "120+", v: "Courses" },
                { k: "40+", v: "Enterprise Clients" },
              ].map((s) => (
                <div key={s.v}>
                  <dt className="text-2xl font-bold text-primary">{s.k}</dt>
                  <dd className="text-xs text-muted-foreground">{s.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 rounded-3xl bg-[image:var(--gradient-primary)] opacity-15 blur-2xl" />
            <img
              src={heroImg}
              alt="Students learning with laptops in a modern classroom"
              width={1600}
              height={1000}
              className="relative rounded-2xl border border-border shadow-[var(--shadow-elegant)]"
            />
          </div>
        </div>
      </section>

      {/* Value Prop */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Why choose Mentora</h2>
          <p className="mt-3 text-muted-foreground">A learning platform designed around outcomes — not hours.</p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            { icon: BookOpen, t: "Practitioner-led curriculum", d: "Courses built and taught by industry practitioners with real-world project labs." },
            { icon: Award, t: "Recognized certifications", d: "Prepare for globally respected certifications with structured paths and mock exams." },
            { icon: Building2, t: "Corporate at scale", d: "Custom cohorts, dashboards, and reporting for teams from 20 to 20,000." },
            { icon: Users, t: "Mentorship on tap", d: "1:1 mentor sessions, doubt-clearing labs and active peer community." },
            { icon: CheckCircle2, t: "Outcome guarantee", d: "Career support, resume reviews and interview practice on select tracks." },
            { icon: Sparkles, t: "Modern learning stack", d: "Interactive labs, adaptive practice tests and AI-assisted study plans." },
          ].map((f) => (
            <div key={f.t} className="group rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)] transition hover:-translate-y-1 hover:border-primary/30">
              <div className="grid h-11 w-11 place-items-center rounded-lg bg-[image:var(--gradient-primary)] text-primary-foreground">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{f.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Programs strip */}
      <section className="bg-secondary/50">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Popular learning tracks</h2>
              <p className="mt-2 text-muted-foreground">Career-ready paths across cloud, security, data and development.</p>
            </div>
            <Link to="/courses" className="text-sm font-semibold text-primary hover:underline">View all courses →</Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { t: "Cloud & DevOps", d: "AWS, Azure, GCP, Kubernetes" },
              { t: "Cybersecurity", d: "CompTIA, CEH, CISSP paths" },
              { t: "Data & AI", d: "Python, ML, Analytics" },
              { t: "Full-Stack Dev", d: "MERN, Java, .NET" },
            ].map((c) => (
              <Link
                key={c.t}
                to="/courses"
                className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)] transition hover:border-primary/40"
              >
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[image:var(--gradient-primary)] opacity-10 transition group-hover:scale-125" />
                <h3 className="text-lg font-semibold">{c.t}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{c.d}</p>
                <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary">Explore <ArrowRight className="h-4 w-4" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-[image:var(--gradient-hero)] p-10 text-primary-foreground shadow-[var(--shadow-elegant)] sm:p-14">
          <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_20%_20%,white,transparent_40%),radial-gradient(circle_at_80%_60%,white,transparent_35%)]" />
          <div className="relative grid gap-8 lg:grid-cols-[2fr_1fr] lg:items-center">
            <div>
              <h2 className="text-3xl font-bold sm:text-4xl">Ready to build the career you want?</h2>
              <p className="mt-3 max-w-xl text-primary-foreground/90">Book a free counselling session with our advisors and get a personalized learning plan.</p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link to="/enquiry" className="inline-flex items-center gap-2 rounded-md bg-background px-5 py-3 text-sm font-semibold text-primary shadow hover:bg-secondary">
                Start Enquiry <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/contact" className="inline-flex items-center rounded-md border border-primary-foreground/40 px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary-foreground/10">
                Contact Sales
              </Link>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
