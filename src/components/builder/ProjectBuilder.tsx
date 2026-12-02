"use client";

import { useEffect, useId, useMemo, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, animate, motion, useReducedMotion } from "framer-motion";
import { addOns, designLevels, formatPrice, themePricing, timelines, websiteTypes, type AddOnId } from "@/content/pricing";
import { site } from "@/content/site";
import { availableThemes, type ThemeId } from "@/content/themes";
import { addOnState, defaultConfig, estimate, normalizeConfig, type Estimate, type ProjectConfig } from "@/lib/estimate";
import { formBackend, newBrowserReference, sendOrderToNetlify } from "@/lib/netlify-forms";
import {
  briefLimits,
  emptyBrief,
  emptyContact,
  uploadRules,
  validateBrief,
  validateContact,
  type ProjectBrief,
  type ProjectContact,
  type RequestErrors,
} from "@/lib/project-request";
import { Button, ButtonLink } from "@/components/ui/Button";

/**
 * The order process: six short steps and a live estimate.
 * Every price comes from src/content/pricing.ts through src/lib/estimate.ts.
 */

const STEPS = ["Website type", "Package and theme", "Size and design", "Options", "Description and references", "Your details"];

type Picture = { id: string; name: string; blob: Blob; url: string };
type Status = "idle" | "submitting" | "success" | "error";

/* ------------------------------------------------------------------ */
/* Small building blocks                                               */
/* ------------------------------------------------------------------ */

function Option({
  type = "radio",
  name,
  checked,
  disabled,
  onChange,
  title,
  description,
  aside,
  note,
}: {
  type?: "radio" | "checkbox";
  name: string;
  checked: boolean;
  disabled?: boolean;
  onChange: () => void;
  title: string;
  description?: string;
  aside?: string;
  note?: string;
}) {
  return (
    <label
      className={`flex gap-4 rounded-xl border p-5 transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-snow ${
        checked ? "border-snow/70 bg-white/[0.06]" : "border-white/10"
      } ${disabled ? "cursor-not-allowed opacity-55" : "cursor-pointer hover:border-white/35"}`}
    >
      <input type={type} name={name} checked={checked} disabled={disabled} onChange={onChange} className="sr-only" />
      <span
        aria-hidden="true"
        className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center border ${type === "radio" ? "rounded-full" : "rounded-md"} ${
          checked ? "border-snow bg-snow" : "border-white/30"
        }`}
      >
        {checked && <span className={`h-2 w-2 bg-ink ${type === "radio" ? "rounded-full" : "rounded-[2px]"}`} />}
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <span className="text-snow">{title}</span>
          {aside && <span className="shrink-0 text-sm text-platinum">{aside}</span>}
        </span>
        {description && <span className="mt-1 block text-sm leading-relaxed text-ash">{description}</span>}
        {note && <span className="mt-1.5 block text-sm text-[#e5c07b]">{note}</span>}
      </span>
    </label>
  );
}

function Stepper({ label, value, min, max, disabled, onChange }: { label: string; value: number; min: number; max: number; disabled?: boolean; onChange: (value: number) => void }) {
  const button = "flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-lg text-snow transition-colors hover:border-white/45 disabled:cursor-not-allowed disabled:opacity-40";
  return (
    <div className="flex items-center gap-4">
      <button type="button" className={button} disabled={disabled || value <= min} onClick={() => onChange(value - 1)} aria-label={`Fewer ${label}`}>
        −
      </button>
      <output aria-live="polite" className="min-w-12 text-center text-3xl font-light tabular-nums text-snow">
        {value}
      </output>
      <button type="button" className={button} disabled={disabled || value >= max} onClick={() => onChange(value + 1)} aria-label={`More ${label}`}>
        +
      </button>
    </div>
  );
}

function Group({ legend, hint, children }: { legend: string; hint?: string; children: ReactNode }) {
  return (
    <fieldset className="mt-10 first:mt-0">
      <legend className="eyebrow">{legend}</legend>
      {hint && <p className="mt-2 text-sm text-ash">{hint}</p>}
      <div className="mt-4 space-y-3">{children}</div>
    </fieldset>
  );
}

function TextField({
  label,
  optional,
  error,
  children,
  id,
}: {
  label: string;
  optional?: boolean;
  error?: string;
  id: string;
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

/** Shrinks a chosen picture and re-saves it as a JPEG in the browser before it is sent. */
async function preparePicture(file: File): Promise<Blob> {
  if (!uploadRules.accept.includes(file.type)) throw new Error("Only JPG, PNG or WebP pictures can be added.");
  if (file.size > uploadRules.maxOriginalBytes) throw new Error("That picture is too large. Please choose one under 12 MB.");

  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new Error(`"${file.name}" could not be opened as a picture.`);
  }

  const scale = Math.min(1, uploadRules.maxDimension / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Your browser could not prepare that picture.");
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  for (const quality of [0.82, 0.65, 0.5]) {
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", quality));
    if (blob && blob.size <= uploadRules.maxBytes) return blob;
  }
  throw new Error(`"${file.name}" is still too large after shrinking. Please choose a smaller picture.`);
}

/* ------------------------------------------------------------------ */
/* Estimate panel                                                      */
/* ------------------------------------------------------------------ */

/** The total counts up or down to its new value instead of jumping. */
function AnimatedPrice({ value }: { value: number }) {
  const node = useRef<HTMLSpanElement>(null);
  const shown = useRef(value);
  const [first] = useState(value);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const element = node.current;
    if (!element) return;
    if (reduceMotion) {
      shown.current = value;
      element.textContent = formatPrice(value);
      return;
    }
    const controls = animate(shown.current, value, {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (current) => {
        shown.current = current;
        element.textContent = formatPrice(Math.round(current));
      },
    });
    return () => controls.stop();
  }, [value, reduceMotion]);

  return <span ref={node}>{formatPrice(first)}</span>;
}

function EstimatePanel({ result }: { result: Estimate }) {
  const money = (amount: number) => (amount === 0 ? "Included" : amount < 0 ? `−${formatPrice(-amount)}` : formatPrice(amount));
  return (
    <div className="rounded-2xl border border-white/10 bg-charcoal/80 p-6 md:p-7">
      <p className="eyebrow">Preliminary estimate</p>

      <ul className="mt-5 space-y-3 text-[0.9375rem]">
        {result.lines.map((item) => (
          <li key={item.label} className="flex justify-between gap-4">
            <span className="text-platinum">
              {item.label}
              {item.note && <span className="block text-xs text-ash">{item.note}</span>}
            </span>
            <span className="shrink-0 tabular-nums text-snow">{money(item.amount)}</span>
          </li>
        ))}
      </ul>

      <div className="mt-5 space-y-2 border-t border-white/10 pt-4 text-[0.9375rem]">
        <p className="flex justify-between gap-4 text-ash">
          <span>Subtotal</span>
          <span className="tabular-nums">{formatPrice(result.subtotal)}</span>
        </p>
        {result.adjustments.map((item) => (
          <p key={item.label} className="flex justify-between gap-4 text-ash">
            <span>
              {item.label} <span className="text-xs">({item.note})</span>
            </span>
            <span className="tabular-nums">
              {item.amount < 0 ? "−" : "+"}
              {formatPrice(Math.abs(item.amount))}
            </span>
          </p>
        ))}
      </div>

      <div className="mt-4 border-t border-white/10 pt-4" aria-live="polite">
        <p className="flex items-baseline justify-between gap-4">
          <span className="text-platinum">Estimated total</span>
          <span className="text-3xl font-light tracking-[-0.02em] tabular-nums text-snow">
            {result.customQuote ? "Custom quote" : <AnimatedPrice value={result.total} />}
          </span>
        </p>
        {result.customQuote && result.total > 0 && (
          <p className="mt-1 text-right text-sm text-ash">Selections so far: {formatPrice(result.total)}</p>
        )}
      </div>

      {result.monthly.length > 0 && (
        <ul className="mt-4 space-y-1 border-t border-white/10 pt-4 text-[0.9375rem]">
          {result.monthly.map((item) => (
            <li key={item.label} className="flex justify-between gap-4 text-platinum">
              <span>{item.label}</span>
              <span className="tabular-nums">{formatPrice(item.amount)} / month</span>
            </li>
          ))}
          <li className="text-xs text-ash">Billed monthly after launch. Not part of the project total.</li>
        </ul>
      )}

      {result.notices.length > 0 && (
        <ul className="mt-4 space-y-2 rounded-lg border border-[#e5c07b]/40 bg-[#e5c07b]/[0.06] p-3 text-sm text-[#ecd9a8]">
          {result.notices.map((notice) => (
            <li key={notice}>{notice}</li>
          ))}
        </ul>
      )}

      {!result.customQuote && (
        <details className="mt-4 border-t border-white/10 pt-4 text-sm">
          <summary className="cursor-pointer text-platinum">How it would be paid</summary>
          <ul className="mt-3 space-y-1.5 text-ash">
            {result.payments.map((item) => (
              <li key={item.label} className="flex justify-between gap-4">
                <span>
                  {item.label} ({item.note})
                </span>
                <span className="tabular-nums">{formatPrice(item.amount)}</span>
              </li>
            ))}
          </ul>
        </details>
      )}

      <p className="mt-5 text-xs leading-relaxed text-ash">
        This is an estimate, not a quote. We review your request and confirm the final price in writing before any payment is
        taken.
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* The builder                                                         */
/* ------------------------------------------------------------------ */

export function ProjectBuilder({ initialTheme }: { initialTheme?: ThemeId }) {
  const uid = useId();
  const themes = availableThemes();

  const [step, setStep] = useState(0);
  const [config, setConfig] = useState<ProjectConfig>(() => {
    const theme = initialTheme && themes.some((item) => item.id === initialTheme) ? initialTheme : defaultConfig.theme;
    return { ...defaultConfig, theme, pages: themePricing[theme].pagesIncluded };
  });
  const [brief, setBrief] = useState<ProjectBrief>(emptyBrief);
  const [links, setLinks] = useState<string[]>([""]);
  const [contact, setContact] = useState<ProjectContact>(emptyContact);
  const [pictures, setPictures] = useState<Picture[]>([]);
  const [pictureProblem, setPictureProblem] = useState("");
  const [errors, setErrors] = useState<RequestErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [problem, setProblem] = useState("");
  const [reference, setReference] = useState("");
  const [trap, setTrap] = useState("");

  const top = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const startedAt = useRef(0);

  useEffect(() => {
    startedAt.current = performance.now();
  }, []);

  const result = useMemo(() => estimate(config), [config]);
  const pricing = themePricing[config.theme];

  /** Change the configuration and keep it consistent with the rules of the price list. */
  function update(patch: Partial<ProjectConfig>) {
    setConfig((current) => {
      const next = { ...current, ...patch };
      if (patch.theme && patch.theme !== current.theme && next.websiteType !== "landing") {
        next.pages = Math.max(themePricing[patch.theme].pagesIncluded, Math.min(next.pages, themePricing[patch.theme].maxPages));
      }
      if (patch.websiteType && patch.websiteType !== "landing" && current.websiteType === "landing") {
        next.pages = themePricing[next.theme].pagesIncluded;
      }
      // The store feature is added automatically for an online store, so take it off again when the type changes.
      if (patch.websiteType && patch.websiteType !== "store" && current.websiteType === "store") {
        next.addOns = next.addOns.filter((id) => id !== "ecommerce");
      }
      return normalizeConfig(next).config;
    });
  }

  function toggleAddOn(id: AddOnId) {
    update({ addOns: config.addOns.includes(id) ? config.addOns.filter((item) => item !== id) : [...config.addOns, id] });
  }

  function go(next: number) {
    setStep(next);
    window.requestAnimationFrame(() => {
      top.current?.scrollIntoView({ behavior: "auto", block: "start" });
      heading.current?.focus({ preventScroll: true });
    });
  }

  function next() {
    if (step === 4) {
      const checked = validateBrief({ ...brief, links });
      if (Object.keys(checked.errors).length > 0) {
        setErrors(checked.errors);
        return;
      }
    }
    setErrors({});
    go(Math.min(step + 1, STEPS.length - 1));
  }

  async function addPictures(event: ChangeEvent<HTMLInputElement>) {
    const chosen = Array.from(event.target.files ?? []);
    event.target.value = "";
    setPictureProblem("");
    const room = uploadRules.maxFiles - pictures.length;
    if (chosen.length > room) setPictureProblem(`You can add up to ${uploadRules.maxFiles} pictures.`);

    const added: Picture[] = [];
    for (const file of chosen.slice(0, Math.max(room, 0))) {
      try {
        const blob = await preparePicture(file);
        added.push({ id: `${Date.now()}-${added.length}-${file.name}`, name: file.name, blob, url: URL.createObjectURL(blob) });
      } catch (error) {
        setPictureProblem(error instanceof Error ? error.message : "That picture could not be added.");
      }
    }
    if (added.length > 0) setPictures((current) => [...current, ...added]);
  }

  function removePicture(id: string) {
    setPictures((current) => {
      current.filter((picture) => picture.id === id).forEach((picture) => URL.revokeObjectURL(picture.url));
      return current.filter((picture) => picture.id !== id);
    });
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step < STEPS.length - 1) {
      next();
      return;
    }
    if (status === "submitting") return;

    const checkedBrief = validateBrief({ ...brief, links });
    const checkedContact = validateContact(contact);
    const found = { ...checkedBrief.errors, ...checkedContact.errors };
    if (Object.keys(found).length > 0) {
      setErrors(found);
      setStatus("error");
      setProblem("Please check the highlighted fields.");
      if (Object.keys(checkedBrief.errors).length > 0) go(4);
      return;
    }

    setErrors({});
    setProblem("");
    setStatus("submitting");

    // Hosted on Netlify: the order goes to Netlify Forms, which keeps it and emails it to us.
    if (formBackend === "netlify") {
      const orderReference = newBrowserReference();
      const received = await sendOrderToNetlify(
        { reference: orderReference, config, estimate: result, brief: checkedBrief.data, contact: checkedContact.data },
        pictures.map((picture) => picture.blob),
        trap,
      );
      if (received) {
        setReference(orderReference);
        setStatus("success");
        window.requestAnimationFrame(() => top.current?.scrollIntoView({ behavior: "auto", block: "start" }));
      } else {
        setProblem(`Your order was not received. Please try again, or email us at ${site.email}.`);
        setStatus("error");
      }
      return;
    }

    const form = new FormData();
    form.append(
      "payload",
      JSON.stringify({
        config,
        brief: checkedBrief.data,
        contact: checkedContact.data,
        referral_code: trap,
        // Both values count milliseconds since the page opened.
        elapsed: Math.round(event.timeStamp - startedAt.current),
      }),
    );
    pictures.forEach((picture, index) => form.append("references", picture.blob, `reference-${index + 1}.jpg`));

    try {
      const response = await fetch("/api/project-request", { method: "POST", body: form });
      const body = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        reference?: string;
        fieldErrors?: RequestErrors;
      } | null;

      // The server answers "ok" only after the order has really been saved or emailed.
      if (response.ok && body?.ok) {
        setReference(body.reference ?? "");
        setStatus("success");
        window.requestAnimationFrame(() => top.current?.scrollIntoView({ behavior: "auto", block: "start" }));
        return;
      }

      if (body?.fieldErrors) setErrors(body.fieldErrors);
      const messages: Record<string, string> = {
        validation: "Please check the highlighted fields.",
        invalid_upload: "One of the pictures could not be accepted. Please remove it and try again.",
        rate_limited: "Too many attempts in a short time. Please wait a few minutes and try again.",
        too_fast: "Please take a moment to review your order, then send it again.",
        payload_too_large: "The pictures are too large together. Please remove one and try again.",
        forbidden: `Your order was not received. Please reload this page and try again, or email us at ${site.email}.`,
        not_configured: `Your order was not received: our form cannot take orders at the moment. Please email us at ${site.email}.`,
        delivery_failed: `Your order was not received. Please try again, or email us at ${site.email}.`,
      };
      setProblem(messages[body?.error ?? ""] ?? `Your order was not received: something went wrong. Please try again, or email us at ${site.email}.`);
      setStatus("error");
    } catch {
      setProblem(`Your order was not sent: we could not reach the server. Please check your connection, or email us at ${site.email}.`);
      setStatus("error");
    }
  }

  const fieldId = (name: string) => `${uid}-${name}`;
  const described = (name: keyof RequestErrors) => (errors[name] ? `${fieldId(name)}-error` : undefined);
  const invalid = (name: keyof RequestErrors) => (errors[name] ? true : undefined);

  /* ---------- Success ---------- */

  if (status === "success") {
    return (
      <div ref={top} className="grid scroll-mt-28 gap-10 lg:grid-cols-12">
        <div role="status" className="rounded-2xl border border-white/[0.12] bg-charcoal/60 p-8 md:p-12 lg:col-span-7">
          <svg width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden="true">
            <circle cx="22" cy="22" r="21" stroke="#c7c9ce" strokeOpacity="0.5" />
            <path d="m14 22.5 5.5 5.5L30.5 17" stroke="#f5f5f6" strokeWidth="1.6" />
          </svg>
          <h2 className="mt-7 text-3xl font-light tracking-[-0.02em] text-snow md:text-4xl">We have your order.</h2>
          <p className="mt-4 max-w-lg leading-relaxed text-ash">
            Thank you, {contact.name.split(" ")[0]}. We will read it carefully and reply to{" "}
            <span className="break-all text-platinum">{contact.email}</span> within one business day, with questions or a
            confirmed quote.
          </p>
          {reference && (
            <p className="mt-5 text-sm text-ash">
              Your order reference: <span className="font-mono text-platinum">{reference}</span>. Keep it, and quote it if you
              contact us.
            </p>
          )}
          <ol className="mt-7 max-w-lg space-y-3 border-t border-white/10 pt-6 text-sm leading-relaxed text-ash">
            {[
              "We review your choices, description and references.",
              "We reply with any questions and a written quote.",
              "Work starts only after you accept the quote and pay the deposit.",
            ].map((item, index) => (
              <li key={item} className="flex gap-4">
                <span className="font-mono text-xs leading-6 text-smoke">{String(index + 1).padStart(2, "0")}</span>
                {item}
              </li>
            ))}
          </ol>
          <p className="mt-6 max-w-lg text-sm leading-relaxed text-ash">
            Nothing has been charged. The figure shown is a preliminary estimate; the price is only final once we send you a
            written quote and you accept it.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/" variant="ghost" arrow={false}>
              Back to the home page
            </ButtonLink>
            <ButtonLink href={site.ask.href} variant="ghost" arrow={false}>
              {site.ask.label}
            </ButtonLink>
          </div>
        </div>
        <div className="lg:col-span-5">
          <EstimatePanel result={result} />
        </div>
      </div>
    );
  }

  /* ---------- Steps ---------- */

  const mainAddOns = addOns.filter((item) => item.group === "Features" && !item.advanced);
  const moreAddOns = addOns.filter((item) => item.group === "Features" && item.advanced);
  const services = addOns.filter((item) => item.group === "Extra services");

  const addOnOption = (item: (typeof addOns)[number]) => {
    const state = addOnState(item.id, config.theme);
    const lockedByStore = item.id === "ecommerce" && config.websiteType === "store" && state.available;
    return (
      <Option
        key={item.id}
        type="checkbox"
        name={`addon-${item.id}`}
        checked={state.available && (config.addOns.includes(item.id) || state.included)}
        disabled={!state.available || state.included || lockedByStore}
        onChange={() => toggleAddOn(item.id)}
        title={item.label}
        description={item.description}
        aside={
          !state.available ? "Not available" : state.included ? "Included" : `${formatPrice(item.price)}${item.billing === "monthly" ? " / month" : item.id === "integration" ? " each" : ""}`
        }
        note={!state.available ? state.reason : lockedByStore ? "Needed for an online store." : undefined}
      />
    );
  };

  return (
    <div ref={top} className="scroll-mt-28">
      <ol className="flex flex-wrap gap-x-6 gap-y-3" aria-label="Steps">
        {STEPS.map((name, index) => (
          <li key={name}>
            <button
              type="button"
              disabled={index > step}
              onClick={() => go(index)}
              aria-current={index === step ? "step" : undefined}
              className={`flex items-center gap-2.5 text-sm transition-colors ${
                index === step ? "text-snow" : index < step ? "text-platinum hover:text-snow" : "cursor-not-allowed text-smoke"
              }`}
            >
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-full border font-mono text-[0.65rem] ${
                  index === step ? "border-snow bg-snow text-ink" : index < step ? "border-white/40" : "border-white/15"
                }`}
              >
                {index + 1}
              </span>
              {name}
            </button>
          </li>
        ))}
      </ol>

      <form noValidate onSubmit={submit} aria-label="Place an order" aria-busy={status === "submitting"} className="mt-10 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 ref={heading} tabIndex={-1} className="text-3xl font-light tracking-[-0.02em] text-snow md:text-4xl">
            {
              [
                "What are we building?",
                "Choose your package and theme",
                "How big, and how custom?",
                "Which options do you need?",
                "Describe what you have in mind",
                "Where should we send your quote?",
              ][step]
            }
          </h2>

          {/* Each step fades out and the next one rises in. */}
          <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={step}
            className="mt-8"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
          >
            {step === 0 && (
              <Group legend="Type of website">
                {websiteTypes.map((item) => (
                  <Option
                    key={item.id}
                    name="websiteType"
                    checked={config.websiteType === item.id}
                    onChange={() => update({ websiteType: item.id })}
                    title={item.label}
                    description={item.description}
                  />
                ))}
              </Group>
            )}

            {step === 1 && (
              <Group legend="Package and theme" hint="Each theme is a package with its own starting price. We shape it around your brand.">
                {themes.map((item) => (
                  <div key={item.id}>
                    <Option
                      name="theme"
                      checked={config.theme === item.id}
                      onChange={() => update({ theme: item.id })}
                      title={item.name}
                      description={item.tagline}
                      aside={`from ${formatPrice(themePricing[item.id].from)}`}
                      note={item.seasonal ? item.seasonal.note : undefined}
                    />
                    <a
                      href={`/themes/${item.id}`}
                      target="_blank"
                      rel="noopener"
                      className="link-line ml-14 mt-2 inline-block text-sm text-ash hover:text-snow"
                    >
                      Try the live example<span className="sr-only"> of {item.name} (opens in a new tab)</span>
                    </a>
                  </div>
                ))}
              </Group>
            )}

            {step === 2 && (
              <>
                <Group
                  legend="Number of pages"
                  hint={
                    config.websiteType === "landing"
                      ? "A landing page is a single page."
                      : `${pricing.pagesIncluded} ${pricing.pagesIncluded === 1 ? "page is" : "pages are"} included. Extra pages are ${formatPrice(pricing.extraPage)} each.`
                  }
                >
                  <Stepper
                    label="pages"
                    value={config.pages}
                    min={1}
                    max={pricing.maxPages + 1}
                    disabled={config.websiteType === "landing"}
                    onChange={(pages) => update({ pages })}
                  />
                </Group>
                <Group legend="Design level" hint="How far we take the design beyond the theme.">
                  {designLevels.map((item) => {
                    const blocked = item.notFor.includes(config.theme);
                    return (
                      <Option
                        key={item.id}
                        name="designLevel"
                        checked={config.designLevel === item.id}
                        disabled={blocked}
                        onChange={() => update({ designLevel: item.id })}
                        title={item.label}
                        description={item.description}
                        aside={item.percent === 0 ? "Included" : `+${item.percent}%`}
                        note={blocked ? "Offered with Modern Professional and Luxury Signature." : undefined}
                      />
                    );
                  })}
                </Group>
              </>
            )}

            {step === 3 && (
              <>
                <Group legend="Features" hint="A contact form is included with every theme.">
                  {mainAddOns.map(addOnOption)}
                  <details className="rounded-xl border border-white/10 p-5">
                    <summary className="cursor-pointer text-platinum">More options</summary>
                    <div className="mt-4 space-y-3">
                      {moreAddOns.map(addOnOption)}
                      {config.addOns.includes("integration") && (
                        <div className="flex items-center justify-between gap-4 rounded-xl border border-white/10 p-5">
                          <span className="text-platinum">How many integrations?</span>
                          <Stepper label="integrations" value={config.integrations} min={1} max={6} onChange={(integrations) => update({ integrations })} />
                        </div>
                      )}
                    </div>
                  </details>
                </Group>
                <Group legend="Extra services">{services.map(addOnOption)}</Group>
                <Group legend="Delivery" hint={`Typical delivery for this theme is ${pricing.delivery} once we have your content.`}>
                  {timelines.map((item) => (
                    <Option
                      key={item.id}
                      name="timeline"
                      checked={config.timeline === item.id}
                      onChange={() => update({ timeline: item.id })}
                      title={item.label}
                      description={item.description}
                      aside={item.percent === 0 ? "No change" : `${item.percent > 0 ? "+" : "−"}${Math.abs(item.percent)}%`}
                    />
                  ))}
                </Group>
              </>
            )}

            {step === 4 && (
              <div className="space-y-9">
                <TextField id={fieldId("business")} label="Your business, audience and goals" error={errors.business}>
                  <textarea
                    id={fieldId("business")}
                    name="business"
                    rows={5}
                    required
                    maxLength={briefLimits.business.max}
                    className="field mt-1"
                    placeholder="What you do, who your customers are, and what the website should achieve."
                    value={brief.business}
                    onChange={(event) => setBrief({ ...brief, business: event.target.value })}
                    aria-invalid={invalid("business")}
                    aria-describedby={described("business")}
                  />
                </TextField>

                <TextField id={fieldId("look")} label="How should it look and feel?" optional error={errors.look}>
                  <textarea
                    id={fieldId("look")}
                    name="look"
                    rows={3}
                    maxLength={briefLimits.long}
                    className="field mt-1 !min-h-24"
                    placeholder="Colors, mood, style. A few words is enough."
                    value={brief.look}
                    onChange={(event) => setBrief({ ...brief, look: event.target.value })}
                    aria-invalid={invalid("look")}
                    aria-describedby={described("look")}
                  />
                </TextField>

                <fieldset>
                  <legend className="eyebrow">Which of our examples do you like?</legend>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {themes.map((item) => {
                      const liked = brief.likedThemes.includes(item.id);
                      return (
                        <label
                          key={item.id}
                          className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-snow ${
                            liked ? "border-snow bg-snow text-ink" : "border-white/15 text-platinum hover:border-white/45"
                          }`}
                        >
                          <input
                            type="checkbox"
                            className="sr-only"
                            checked={liked}
                            onChange={() =>
                              setBrief({
                                ...brief,
                                likedThemes: liked ? brief.likedThemes.filter((id) => id !== item.id) : [...brief.likedThemes, item.id],
                              })
                            }
                          />
                          {item.name}
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                <fieldset>
                  <legend className="eyebrow flex w-full items-center justify-between">
                    <span>Websites you like</span>
                    <span className="normal-case tracking-normal text-smoke">Optional</span>
                  </legend>
                  <div className="mt-1 space-y-1">
                    {links.map((value, index) => (
                      <input
                        key={index}
                        type="url"
                        inputMode="url"
                        aria-label={`Website link ${index + 1}`}
                        placeholder="https://"
                        maxLength={briefLimits.link}
                        className="field"
                        value={value}
                        onChange={(event) => setLinks(links.map((link, position) => (position === index ? event.target.value : link)))}
                        aria-invalid={invalid("links")}
                      />
                    ))}
                  </div>
                  {errors.links && <p className="mt-2 text-sm text-[#f0a8a0]">{errors.links}</p>}
                  {links.length < briefLimits.maxLinks && (
                    <button type="button" onClick={() => setLinks([...links, ""])} className="link-line mt-3 text-sm text-ash hover:text-snow">
                      Add another link
                    </button>
                  )}
                </fieldset>

                <fieldset>
                  <legend className="eyebrow flex w-full items-center justify-between">
                    <span>Reference pictures</span>
                    <span className="normal-case tracking-normal text-smoke">Optional</span>
                  </legend>
                  <p className="mt-2 text-sm text-ash">
                    Up to {uploadRules.maxFiles} pictures, JPG, PNG or WebP. They are shrunk on your device before they are sent.
                  </p>
                  {pictures.length > 0 && (
                    <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {pictures.map((picture) => (
                        <li key={picture.id} className="relative overflow-hidden rounded-lg border border-white/10">
                          <img src={picture.url} alt={`Reference picture: ${picture.name}`} className="aspect-square w-full object-cover" />
                          <button
                            type="button"
                            onClick={() => removePicture(picture.id)}
                            className="absolute right-1.5 top-1.5 rounded-full bg-ink/85 px-2.5 py-1 text-xs text-snow hover:bg-ink"
                          >
                            Remove<span className="sr-only"> {picture.name}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                  {pictures.length < uploadRules.maxFiles && (
                    <label className="btn btn--ghost mt-4 cursor-pointer px-5 py-2.5 text-[0.8125rem] has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-snow">
                      <input type="file" accept={uploadRules.accept.join(",")} multiple className="sr-only" onChange={addPictures} />
                      Add pictures
                    </label>
                  )}
                  <p aria-live="polite" className="mt-3 text-sm text-[#f0a8a0]">
                    {pictureProblem}
                  </p>
                </fieldset>

                <TextField id={fieldId("likes")} label="What do you like or dislike about them?" optional error={errors.likes}>
                  <textarea
                    id={fieldId("likes")}
                    name="likes"
                    rows={3}
                    maxLength={briefLimits.long}
                    className="field mt-1 !min-h-24"
                    value={brief.likes}
                    onChange={(event) => setBrief({ ...brief, likes: event.target.value })}
                    aria-invalid={invalid("likes")}
                    aria-describedby={described("likes")}
                  />
                </TextField>

                <TextField id={fieldId("requests")} label="Anything else we should know?" optional error={errors.requests}>
                  <textarea
                    id={fieldId("requests")}
                    name="requests"
                    rows={3}
                    maxLength={briefLimits.long}
                    className="field mt-1 !min-h-24"
                    value={brief.requests}
                    onChange={(event) => setBrief({ ...brief, requests: event.target.value })}
                    aria-invalid={invalid("requests")}
                    aria-describedby={described("requests")}
                  />
                </TextField>
              </div>
            )}

            {step === 5 && (
              <div className="grid gap-x-8 gap-y-9 sm:grid-cols-2">
                <TextField id={fieldId("name")} label="Your name" error={errors.name}>
                  <input
                    id={fieldId("name")}
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    maxLength={80}
                    className="field mt-1"
                    value={contact.name}
                    onChange={(event) => setContact({ ...contact, name: event.target.value })}
                    aria-invalid={invalid("name")}
                    aria-describedby={described("name")}
                  />
                </TextField>
                <TextField id={fieldId("email")} label="Email address" error={errors.email}>
                  <input
                    id={fieldId("email")}
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    required
                    maxLength={254}
                    className="field mt-1"
                    value={contact.email}
                    onChange={(event) => setContact({ ...contact, email: event.target.value })}
                    aria-invalid={invalid("email")}
                    aria-describedby={described("email")}
                  />
                </TextField>
                <TextField id={fieldId("company")} label="Business name" optional error={errors.company}>
                  <input
                    id={fieldId("company")}
                    name="company"
                    type="text"
                    autoComplete="organization"
                    maxLength={120}
                    className="field mt-1"
                    value={contact.company}
                    onChange={(event) => setContact({ ...contact, company: event.target.value })}
                    aria-invalid={invalid("company")}
                    aria-describedby={described("company")}
                  />
                </TextField>
                <TextField id={fieldId("phone")} label="Phone" optional error={errors.phone}>
                  <input
                    id={fieldId("phone")}
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    maxLength={30}
                    className="field mt-1"
                    value={contact.phone}
                    onChange={(event) => setContact({ ...contact, phone: event.target.value })}
                    aria-invalid={invalid("phone")}
                    aria-describedby={described("phone")}
                  />
                </TextField>
                <p className="text-sm leading-relaxed text-ash sm:col-span-2">
                  Placing this order does not charge you anything. It becomes binding only when you accept our written quote. Your
                  details are used only to reply to this order.
                </p>
              </div>
            )}
          </motion.div>
          </AnimatePresence>

          {/* Honeypot. Hidden from people and assistive technology; simple bots fill it in. */}
          <div className="hp-field" aria-hidden="true">
            <label htmlFor={fieldId("referral")}>Leave this field empty</label>
            <input id={fieldId("referral")} name="referral_code" type="text" tabIndex={-1} autoComplete="off" value={trap} onChange={(event) => setTrap(event.target.value)} />
          </div>

          <div aria-live="assertive">
            {status === "error" && problem && (
              <p role="alert" className="mt-8 rounded-lg border border-[#f0a8a0]/40 bg-[#f0a8a0]/[0.06] px-4 py-3 text-sm leading-relaxed text-[#f6c4be]">
                {problem}
              </p>
            )}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
            <Button type="button" variant="ghost" arrow={false} disabled={step === 0} onClick={() => go(step - 1)}>
              Back
            </Button>
            <p className="text-sm text-ash lg:hidden">
              Estimate: <span className="text-snow">{result.customQuote ? "Custom quote" : formatPrice(result.total)}</span>
            </p>
            {step < STEPS.length - 1 ? (
              <Button type="button" onClick={next}>
                Continue
              </Button>
            ) : (
              <Button type="submit" disabled={status === "submitting"} arrow={status !== "submitting"}>
                {status === "submitting" ? (
                  <>
                    <span className="spinner" aria-hidden="true" />
                    Sending your order…
                  </>
                ) : (
                  "Place order"
                )}
              </Button>
            )}
          </div>
        </div>

        <aside aria-label="Your estimate" className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <EstimatePanel result={result} />
          </div>
        </aside>
      </form>
    </div>
  );
}
