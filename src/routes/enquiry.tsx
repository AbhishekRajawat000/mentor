import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/Layout";
import { useState } from "react";
import { CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { submitLead } from "@/lib/leads.functions";
import { toast } from "sonner";
import { z } from "zod";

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

const COURSE_OPTIONS = [
  "Cloud & DevOps",
  "Cybersecurity",
  "Data & AI",
  "Full-Stack Development",
  "Not sure yet",
] as const;

const EnquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Name must be under 120 characters.")
    .regex(/^[\p{L}\p{M}\s.'-]+$/u, "Name can only contain letters, spaces, apostrophes, and hyphens."),
  email: z
    .string()
    .trim()
    .min(1, "Email is required.")
    .email("Enter a valid email address, like name@example.com.")
    .max(255, "Email must be under 255 characters."),
  phone: z
    .string()
    .trim()
    .min(7, "Phone number seems too short.")
    .max(20, "Phone number seems too long.")
    .regex(/^[+\d][\d\s\-().]{5,}$/, "Use digits and, optionally, a leading +, spaces, or dashes."),
  location: z
    .string()
    .trim()
    .max(160, "Location must be under 160 characters.")
    .optional()
    .or(z.literal("")),
  course_interest: z
    .enum(COURSE_OPTIONS, { message: "Please choose a course track." }),
  experience_level: z.enum(["Beginner", "Intermediate", "Advanced"]),
  message: z
    .string()
    .trim()
    .max(2000, "Message must be under 2000 characters.")
    .optional()
    .or(z.literal("")),
  consent: z.literal(true, { message: "Please agree to be contacted so we can follow up." }),
});

type FieldName = keyof z.infer<typeof EnquirySchema>;
type Errors = Partial<Record<FieldName, string>>;

const initialValues = {
  name: "",
  email: "",
  phone: "",
  location: "",
  course_interest: "",
  experience_level: "Beginner",
  message: "",
  consent: false,
};

function Enquiry() {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [values, setValues] = useState<typeof initialValues>(initialValues);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const submit = useServerFn(submitLead);

  function validate(next = values): Errors {
    const result = EnquirySchema.safeParse(next);
    if (result.success) return {};
    const out: Errors = {};
    for (const issue of result.error.issues) {
      const key = issue.path[0] as FieldName | undefined;
      if (key && !out[key]) out[key] = issue.message;
    }
    return out;
  }

  function setField<K extends keyof typeof initialValues>(name: K, value: (typeof initialValues)[K]) {
    const next = { ...values, [name]: value };
    setValues(next);
    if (touched[name as FieldName] || errors[name as FieldName]) {
      setErrors(validate(next));
    }
  }

  function onBlur(name: FieldName) {
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors(validate());
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    const found = validate();
    setErrors(found);
    setTouched({
      name: true,
      email: true,
      phone: true,
      location: true,
      course_interest: true,
      experience_level: true,
      message: true,
      consent: true,
    });
    if (Object.keys(found).length > 0) {
      toast.error("Please fix the highlighted fields.");
      const firstKey = Object.keys(found)[0];
      const el = document.querySelector<HTMLElement>(`[data-field="${firstKey}"]`);
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
      el?.focus();
      return;
    }

    setSubmitting(true);
    try {
      await submit({
        data: {
          name: values.name.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          location: values.location.trim(),
          course_interest: values.course_interest,
          experience_level: values.experience_level,
          message: values.message.trim(),
        },
      });
      setSent(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      console.error(err);
      toast.error("Could not submit your enquiry. Please try again in a moment.");
    } finally {
      setSubmitting(false);
    }
  }

  const showError = (name: FieldName) => (touched[name] ? errors[name] : undefined);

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
          <form onSubmit={onSubmit} noValidate className="rounded-2xl border border-border bg-card p-8 shadow-[var(--shadow-card)]">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label="Full name"
                name="name"
                value={values.name}
                onChange={(v) => setField("name", v)}
                onBlur={() => onBlur("name")}
                error={showError("name")}
                autoComplete="name"
                required
              />
              <Field
                label="Email address"
                name="email"
                type="email"
                value={values.email}
                onChange={(v) => setField("email", v)}
                onBlur={() => onBlur("email")}
                error={showError("email")}
                autoComplete="email"
                required
              />
              <Field
                label="Phone"
                name="phone"
                type="tel"
                value={values.phone}
                onChange={(v) => setField("phone", v)}
                onBlur={() => onBlur("phone")}
                error={showError("phone")}
                autoComplete="tel"
                placeholder="+91 98765 43210"
                required
              />
              <Field
                label="City / Country"
                name="location"
                value={values.location}
                onChange={(v) => setField("location", v)}
                onBlur={() => onBlur("location")}
                error={showError("location")}
                autoComplete="address-level2"
              />
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="course_interest" className="block text-sm font-medium">
                  Course interest <span className="text-destructive">*</span>
                </label>
                <select
                  id="course_interest"
                  data-field="course_interest"
                  name="course_interest"
                  value={values.course_interest}
                  onChange={(e) => setField("course_interest", e.target.value)}
                  onBlur={() => onBlur("course_interest")}
                  aria-invalid={!!showError("course_interest")}
                  aria-describedby={showError("course_interest") ? "course_interest-error" : undefined}
                  className={selectClass(!!showError("course_interest"))}
                >
                  <option value="" disabled>Select a track</option>
                  {COURSE_OPTIONS.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                <FieldError id="course_interest-error" message={showError("course_interest")} />
              </div>
              <div>
                <label htmlFor="experience_level" className="block text-sm font-medium">Experience level</label>
                <select
                  id="experience_level"
                  data-field="experience_level"
                  name="experience_level"
                  value={values.experience_level}
                  onChange={(e) => setField("experience_level", e.target.value as typeof values.experience_level)}
                  className={selectClass(false)}
                >
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="message" className="block text-sm font-medium">Anything else we should know?</label>
              <textarea
                id="message"
                data-field="message"
                name="message"
                rows={4}
                maxLength={2000}
                value={values.message}
                onChange={(e) => setField("message", e.target.value)}
                onBlur={() => onBlur("message")}
                aria-invalid={!!showError("message")}
                aria-describedby={showError("message") ? "message-error" : "message-count"}
                className={inputClass(!!showError("message"))}
              />
              <div className="mt-1 flex items-center justify-between">
                <FieldError id="message-error" message={showError("message")} />
                <span id="message-count" className="ml-auto text-xs text-muted-foreground">
                  {values.message.length}/2000
                </span>
              </div>
            </div>

            <div className="mt-5">
              <label className="flex items-start gap-2 text-sm text-muted-foreground">
                <input
                  type="checkbox"
                  data-field="consent"
                  checked={values.consent}
                  onChange={(e) => setField("consent", e.target.checked)}
                  onBlur={() => onBlur("consent")}
                  aria-invalid={!!showError("consent")}
                  aria-describedby={showError("consent") ? "consent-error" : undefined}
                  className="mt-1 h-4 w-4 rounded border-input text-primary focus:ring-ring"
                />
                <span>I agree to be contacted by Mentora Global about my enquiry.</span>
              </label>
              <FieldError id="consent-error" message={showError("consent")} />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-[image:var(--gradient-primary)] px-5 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-elegant)] disabled:opacity-70 sm:w-auto"
            >
              {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
              {submitting ? "Submitting..." : "Submit enquiry"}
            </button>
          </form>
        )}
      </section>
    </SiteLayout>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  value,
  onChange,
  onBlur,
  error,
  autoComplete,
  placeholder,
}: {
  label: string;
  name: FieldName;
  type?: string;
  required?: boolean;
  value: string;
  onChange: (v: string) => void;
  onBlur: () => void;
  error?: string;
  autoComplete?: string;
  placeholder?: string;
}) {
  const errorId = `${name}-error`;
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium">
        {label} {required && <span className="text-destructive">*</span>}
      </label>
      <input
        id={name}
        name={name}
        data-field={name}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        autoComplete={autoComplete}
        placeholder={placeholder}
        aria-invalid={!!error}
        aria-describedby={error ? errorId : undefined}
        className={inputClass(!!error)}
      />
      <FieldError id={errorId} message={error} />
    </div>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1 flex items-start gap-1 text-xs text-destructive">
      <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
      <span>{message}</span>
    </p>
  );
}

function inputClass(hasError: boolean) {
  return `mt-1 w-full rounded-md border bg-background px-3 py-2 text-sm outline-none transition focus:ring-2 ${
    hasError
      ? "border-destructive focus:border-destructive focus:ring-destructive/30"
      : "border-input focus:border-primary focus:ring-ring/30"
  }`;
}

function selectClass(hasError: boolean) {
  return inputClass(hasError);
}
