import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/Layout";
import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { submitLead } from "@/lib/leads.functions";
import { toast } from "sonner";

export const Route = createFileRoute("/enquiry")({
  head: () => ({
    meta: [
      { title: "Student Enquiry — Mentora Global" },
      { name: "description", content: "Submit a student enquiry to get personalized course recommendations, fee details and counselling from Mentora Global advisors." },
      { property: "og:title", content: "Student Enquiry — Mentora Global" },
      { property: "og:description", content: "Get personalized guidance from our education advisors." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Enquiry,
});

function Enquiry() {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const submit = useServerFn(submitLead);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      name: String(fd.get("name") ?? "").trim(),
      email: String(fd.get("email") ?? "").trim(),
      phone: String(fd.get("phone") ?? "").trim(),
      location: String(fd.get("location") ?? "").trim(),
      course_interest: String(fd.get("course_interest") ?? "").trim(),
      experience_level: String(fd.get("experience_level") ?? "").trim(),
      message: String(fd.get("message") ?? "").trim(),
    };
    setSubmitting(true);
    try {
      await submit({ data: payload });
      setSent(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      console.error(err);
      toast.error("Could not submit your enquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <SiteLayout>
      <PageHero eyebrow="Student enquiry" title="Get personalized course guidance." subtitle="Tell us a bit about your goals and our advisors will build a personalized learning plan for you." />
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        {sent ? (
          <div className="rounded-2xl border border-border bg-card p-10 text-center shadow-[var(--shadow-card)]">
            <CheckCircle2 className="mx-auto h-12 w-12 text-primary" />
            <h2 className="mt-4 text-2xl font-bold">Enquiry received!</h2>
            <p className="mt-2 text-muted-foreground">Thanks for reaching out. A Mentora advisor will contact you within 24 hours.</p>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="rounded-2xl border border-border bg-card p-8 shadow-[var(--shadow-card)]">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name" name="name" required />
              <Field label="Email address" name="email" type="email" required />
              <Field label="Phone" name="phone" required />
              <Field label="City / Country" name="location" />
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium">Course interest</label>
                <select name="course_interest" required defaultValue="" className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring/30">
                  <option value="" disabled>Select a track</option>
                  <option>Cloud & DevOps</option>
                  <option>Cybersecurity</option>
                  <option>Data & AI</option>
                  <option>Full-Stack Development</option>
                  <option>Not sure yet</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium">Experience level</label>
                <select name="experience_level" defaultValue="Beginner" className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring/30">
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-sm font-medium">Anything else we should know?</label>
              <textarea name="message" rows={4} className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring/30" />
            </div>

            <label className="mt-5 flex items-start gap-2 text-sm text-muted-foreground">
              <input type="checkbox" required className="mt-1 h-4 w-4 rounded border-input text-primary focus:ring-ring" />
              <span>I agree to be contacted by Mentora Global about my enquiry.</span>
            </label>

            <button type="submit" disabled={submitting} className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-[image:var(--gradient-primary)] px-5 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-elegant)] disabled:opacity-70 sm:w-auto">
              {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
              {submitting ? "Submitting..." : "Submit enquiry"}
            </button>
          </form>
        )}
      </section>
    </SiteLayout>
  );
}

function Field({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium">{label}</label>
      <input id={name} name={name} type={type} required={required} className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring/30" />
    </div>
  );
}
