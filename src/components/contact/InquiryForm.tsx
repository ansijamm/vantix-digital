"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { contact } from "@/content/home";
import { serviceOptions } from "@/content/services";
import { site } from "@/content/site";
import { emptyInquiry, limits, timelineOptions, validateInquiry, type FieldErrors, type Inquiry, type InquiryField } from "@/lib/inquiry";
import { formBackend, newBrowserReference, sendQuestionToNetlify } from "@/lib/netlify-forms";
import { Button } from "@/components/ui/Button";

type Status = "idle" | "submitting" | "success" | "error";

const FIELD_ORDER: InquiryField[] = ["name", "email", "company", "service", "timeline", "message"];

/** What to tell the visitor, and whether to offer the email address as a way around the problem. */
type Problem = { text: string; offerEmail: boolean };

const NO_PROBLEM: Problem = { text: "", offerEmail: false };

function problemFor(code: string | undefined): Problem {
  switch (code) {
    case "validation":
      return { text: "Please check the highlighted fields and try again.", offerEmail: false };
    case "rate_limited":
      return { text: "Too many attempts in a short time. Please wait a few minutes and try again.", offerEmail: false };
    case "too_fast":
      return { text: "Please take a moment to review your message, then send it again.", offerEmail: false };
    case "not_configured":
      return { text: "Your question was not received: our form cannot take messages at the moment. Please email us directly:", offerEmail: true };
    case "delivery_failed":
      return { text: "Your question was not received. Please try again, or email us directly:", offerEmail: true };
    case "forbidden":
      return { text: "Your question was not received. Please reload this page and try again, or email us directly:", offerEmail: true };
    case "network":
      return {
        text: "Your question was not sent: we could not reach the server. Please check your connection and try again, or email us directly:",
        offerEmail: true,
      };
    default:
      return { text: "Your question was not received: something went wrong. Please try again, or email us directly:", offerEmail: true };
  }
}

function Field({
  id,
  label,
  optional,
  error,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="eyebrow flex items-center justify-between">
        <span>{label}</span>
        {optional && <span className="normal-case tracking-normal text-smoke">Optional</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm text-[#f0a8a0]">
          {error}
        </p>
      )}
    </div>
  );
}

/**
 * The "Ask a question" form.
 * `about` names what the visitor was looking at (for example a theme), and starts the message for them.
 */
export function InquiryForm({ about }: { about?: string }) {
  const uid = useId();
  const fieldId = (name: string) => `${uid}-${name}`;

  const [values, setValues] = useState<Inquiry>(() => ({ ...emptyInquiry, message: about ? `About the ${about} theme: ` : "" }));
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [problem, setProblem] = useState<Problem>(NO_PROBLEM);
  const [sentTo, setSentTo] = useState("");
  const [reference, setReference] = useState("");
  const [trap, setTrap] = useState("");

  const form = useRef<HTMLFormElement>(null);
  const confirmation = useRef<HTMLDivElement>(null);
  const startedAt = useRef(0);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (status === "success") confirmation.current?.focus();
  }, [status]);

  function set(field: InquiryField, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function focusFirstError(found: FieldErrors) {
    const first = FIELD_ORDER.find((field) => found[field]);
    if (first) form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const checked = validateInquiry(values);
    if (!checked.ok) {
      setErrors(checked.errors);
      setStatus("error");
      setProblem(problemFor("validation"));
      focusFirstError(checked.errors);
      return;
    }

    setErrors({});
    setProblem(NO_PROBLEM);
    setStatus("submitting");

    // Hosted on Netlify: the question goes to Netlify Forms, which keeps it and emails it to us.
    if (formBackend === "netlify") {
      const questionReference = newBrowserReference();
      const received = await sendQuestionToNetlify(questionReference, checked.data, trap);
      if (received) {
        setSentTo(checked.data.email);
        setReference(questionReference);
        setValues(emptyInquiry);
        setStatus("success");
      } else {
        setProblem(problemFor("delivery_failed"));
        setStatus("error");
      }
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...checked.data, referral_code: trap, elapsed: Date.now() - startedAt.current }),
      });
      const result = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        reference?: string;
        fieldErrors?: FieldErrors;
      } | null;

      // The server answers "ok" only after the question has really been saved or emailed.
      if (response.ok && result?.ok) {
        setSentTo(checked.data.email);
        setReference(result.reference ?? "");
        setValues(emptyInquiry);
        setStatus("success");
        return;
      }

      if (result?.fieldErrors) {
        setErrors(result.fieldErrors);
        focusFirstError(result.fieldErrors);
      }
      setProblem(problemFor(result?.error ?? "unknown"));
      setStatus("error");
    } catch {
      setProblem(problemFor("network"));
      setStatus("error");
    }
  }

  function reset() {
    setStatus("idle");
    setProblem(NO_PROBLEM);
    startedAt.current = Date.now();
  }

  const describedBy = (field: InquiryField) => (errors[field] ? `${fieldId(field)}-error` : undefined);
  const submitting = status === "submitting";

  return (
    <AnimatePresence mode="wait" initial={false}>
      {status === "success" ? (
        <motion.div
          key="success"
          ref={confirmation}
          tabIndex={-1}
          role="status"
          className="flex min-h-[30rem] flex-col items-start justify-center rounded-2xl border border-white/[0.12] bg-charcoal/60 p-8 md:p-12"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <svg width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden="true">
            <circle cx="22" cy="22" r="21" stroke="#c7c9ce" strokeOpacity="0.5" />
            <path d="m14 22.5 5.5 5.5L30.5 17" stroke="#f5f5f6" strokeWidth="1.6" />
          </svg>
          <h3 className="mt-7 text-3xl font-light tracking-[-0.02em] text-snow">Thank you. We have your question.</h3>
          <p className="mt-4 max-w-md leading-relaxed text-ash">
            We reply within one business day, to <span className="break-all text-platinum">{sentTo}</span>.
          </p>
          {reference && (
            <p className="mt-5 text-sm text-ash">
              Reference: <span className="font-mono text-platinum">{reference}</span>
            </p>
          )}
          <Button type="button" variant="ghost" arrow={false} className="mt-9" onClick={reset}>
            Ask another question
          </Button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          ref={form}
          noValidate
          onSubmit={onSubmit}
          aria-label="Ask a question"
          aria-busy={submitting}
          className="relative"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="grid gap-x-8 gap-y-9 sm:grid-cols-2">
            <Field id={fieldId("name")} label="Your name" error={errors.name}>
              <input
                id={fieldId("name")}
                name="name"
                type="text"
                autoComplete="name"
                required
                maxLength={limits.name.max}
                className="field mt-1"
                value={values.name}
                onChange={(event) => set("name", event.target.value)}
                aria-invalid={errors.name ? true : undefined}
                aria-describedby={describedBy("name")}
              />
            </Field>

            <Field id={fieldId("email")} label="Email address" error={errors.email}>
              <input
                id={fieldId("email")}
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                required
                maxLength={limits.email.max}
                className="field mt-1"
                value={values.email}
                onChange={(event) => set("email", event.target.value)}
                aria-invalid={errors.email ? true : undefined}
                aria-describedby={describedBy("email")}
              />
            </Field>

            <Field id={fieldId("company")} label="Company" optional error={errors.company}>
              <input
                id={fieldId("company")}
                name="company"
                type="text"
                autoComplete="organization"
                maxLength={limits.company.max}
                className="field mt-1"
                value={values.company}
                onChange={(event) => set("company", event.target.value)}
                aria-invalid={errors.company ? true : undefined}
                aria-describedby={describedBy("company")}
              />
            </Field>

            <Field id={fieldId("service")} label="What do you need?" optional error={errors.service}>
              <select
                id={fieldId("service")}
                name="service"
                className="field mt-1"
                value={values.service}
                onChange={(event) => set("service", event.target.value)}
                aria-invalid={errors.service ? true : undefined}
                aria-describedby={describedBy("service")}
              >
                <option value="">Select an option</option>
                {serviceOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </Field>

            <div className="sm:col-span-2">
              <Field id={fieldId("timeline")} label="Ideal timeline" optional error={errors.timeline}>
                <select
                  id={fieldId("timeline")}
                  name="timeline"
                  className="field mt-1"
                  value={values.timeline}
                  onChange={(event) => set("timeline", event.target.value)}
                  aria-invalid={errors.timeline ? true : undefined}
                  aria-describedby={describedBy("timeline")}
                >
                  <option value="">Select an option</option>
                  {timelineOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <div className="sm:col-span-2">
              <Field id={fieldId("message")} label="Your question" error={errors.message}>
                <textarea
                  id={fieldId("message")}
                  name="message"
                  required
                  rows={5}
                  maxLength={limits.message.max}
                  placeholder="Ask about prices, timing, what a theme includes, or tell us about your project."
                  className="field mt-1"
                  value={values.message}
                  onChange={(event) => set("message", event.target.value)}
                  aria-invalid={errors.message ? true : undefined}
                  aria-describedby={describedBy("message")}
                />
              </Field>
            </div>
          </div>

          {/* Honeypot. Hidden from people and assistive technology; simple bots fill it in. */}
          <div className="hp-field" aria-hidden="true">
            <label htmlFor={fieldId("referral")}>Leave this field empty</label>
            <input
              id={fieldId("referral")}
              name="referral_code"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={trap}
              onChange={(event) => setTrap(event.target.value)}
            />
          </div>

          <div aria-live="assertive">
            {status === "error" && problem.text && (
              <p role="alert" className="mt-8 rounded-lg border border-[#f0a8a0]/40 bg-[#f0a8a0]/[0.06] px-4 py-3 text-sm leading-relaxed text-[#f6c4be]">
                {problem.text}
                {problem.offerEmail && (
                  <>
                    {" "}
                    <a href={`mailto:${site.email}`} className="break-all underline underline-offset-4">
                      {site.email}
                    </a>
                  </>
                )}
              </p>
            )}
          </div>

          <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <Button type="submit" disabled={submitting} aria-disabled={submitting} arrow={!submitting}>
              {submitting ? (
                <>
                  <span className="spinner" aria-hidden="true" />
                  Sending…
                </>
              ) : (
                "Send question"
              )}
            </Button>
            <p className="max-w-xs text-sm leading-relaxed text-smoke">{contact.privacyNote}</p>
          </div>

          <noscript>
            <p className="mt-6 text-sm text-ash">
              This form needs JavaScript. You can also email us at {site.email}.
            </p>
          </noscript>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
