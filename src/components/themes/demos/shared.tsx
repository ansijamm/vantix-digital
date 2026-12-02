"use client";

import { createContext, useCallback, useContext, useEffect, useId, useRef, useState, type FormEvent } from "react";

/**
 * Building blocks shared by the four theme examples.
 *
 * Each example is a small working website: its menu opens real pages, its
 * forms check what is typed, and its pictures are real photographs. The
 * content is sample content, and the examples say so.
 */

/** True inside the small store thumbnails: no scroll effects, smaller pictures. */
export const DemoStill = createContext(false);

/* ------------------------------------------------------------------ */
/* Pictures                                                            */
/* ------------------------------------------------------------------ */

/**
 * A photograph from public/themes/. Sources and licenses: docs/LICENSES.md.
 * Thumbnails load the small "-sm" copy of the same picture.
 */
export function Photo({ name, alt, className = "", eager = false }: { name: string; alt: string; className?: string; eager?: boolean }) {
  const still = useContext(DemoStill);
  return (
    <img
      src={`/themes/${name}${still ? "-sm" : ""}.jpg`}
      alt={still ? "" : alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Pages inside an example                                             */
/* ------------------------------------------------------------------ */

/** The scrolling box an example sits in (the preview frame, or the full-screen view). */
const scrollerOf = (element: HTMLElement | null) => element?.closest<HTMLElement>("[data-demo-scroll]") ?? null;

/**
 * Lets an example behave like a website with several pages.
 * `go("menu")` opens a page from the top; `go("home", "hours")` opens a page
 * and scrolls to the part marked data-anchor="hours".
 */
export function useDemoPages<Page extends string>(first: Page) {
  // `visit` changes on every call to go(), so choosing the page that is already open still scrolls.
  const [view, setView] = useState<{ page: Page; anchor?: string; visit: number }>({ page: first, visit: 0 });
  const root = useRef<HTMLDivElement>(null);

  // Runs after the chosen page is on screen.
  useEffect(() => {
    if (view.visit === 0) return;
    const scroller = scrollerOf(root.current);
    if (!scroller) return;
    const target = view.anchor ? root.current?.querySelector<HTMLElement>(`[data-anchor="${view.anchor}"]`) : null;
    if (!target) {
      scroller.scrollTo({ top: 0 });
      return;
    }
    const top = target.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop;
    scroller.scrollTo({ top: Math.max(0, top - 72), behavior: "smooth" });
  }, [view]);

  const go = useCallback((page: Page, anchor?: string) => {
    setView((current) => ({ page, anchor, visit: current.visit + 1 }));
  }, []);

  return { page: view.page, go, root };
}

/* ------------------------------------------------------------------ */
/* Sample form                                                         */
/* ------------------------------------------------------------------ */

export type SampleField = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "textarea" | "select";
  options?: string[];
  required?: boolean;
  /** Takes half the width on wider screens. */
  half?: boolean;
  placeholder?: string;
};

export type SampleFormClasses = {
  label: string;
  input: string;
  button: string;
  error: string;
  /** The panel shown after a valid form is sent. */
  note: string;
  noteButton: string;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;

/**
 * A working form for an example website. It checks what is typed, exactly as
 * the real one would. Because this is an example, nothing is sent anywhere,
 * and the form says so instead of pretending.
 */
export function SampleForm({
  fields,
  submit,
  destination,
  classes,
  initial,
}: {
  fields: SampleField[];
  submit: string;
  /** Where the message would go on the customer's real website, for example "the bakery's inbox". */
  destination: string;
  classes: SampleFormClasses;
  initial?: Record<string, string>;
}) {
  const uid = useId();
  const [values, setValues] = useState<Record<string, string>>(initial ?? {});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found: Record<string, string> = {};
    for (const field of fields) {
      const value = (values[field.name] ?? "").trim();
      if (field.required && !value) found[field.name] = "Please fill this in.";
      else if (field.type === "email" && value && !EMAIL.test(value)) found[field.name] = "Please enter a valid email address.";
    }
    setErrors(found);
    if (Object.keys(found).length === 0) setSent(true);
  }

  if (sent) {
    return (
      <div role="status" className={classes.note}>
        <p className="font-medium">This is an example, so nothing was sent.</p>
        <p className="mt-2 opacity-80">On your website, this message would arrive in {destination}, and the visitor would see your own thank-you note here.</p>
        <button
          type="button"
          className={classes.noteButton}
          onClick={() => {
            setSent(false);
            setValues(initial ?? {});
          }}
        >
          Try the form again
        </button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-x-5 gap-y-5 @xl:grid-cols-2">
      {fields.map((field) => {
        const id = `${uid}-${field.name}`;
        const shared = {
          id,
          name: field.name,
          value: values[field.name] ?? "",
          placeholder: field.placeholder,
          "aria-invalid": errors[field.name] ? (true as const) : undefined,
          "aria-describedby": errors[field.name] ? `${id}-error` : undefined,
          className: classes.input,
        };
        const set = (value: string) => {
          setValues((current) => ({ ...current, [field.name]: value }));
          if (errors[field.name]) setErrors((current) => Object.fromEntries(Object.entries(current).filter(([name]) => name !== field.name)));
        };
        return (
          <div key={field.name} className={field.half ? "" : "@xl:col-span-2"}>
            <label htmlFor={id} className={classes.label}>
              {field.label}
            </label>
            {field.type === "textarea" ? (
              <textarea {...shared} rows={4} onChange={(event) => set(event.target.value)} />
            ) : field.type === "select" ? (
              <select {...shared} onChange={(event) => set(event.target.value)}>
                <option value="">Choose one</option>
                {field.options?.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            ) : (
              <input {...shared} type={field.type ?? "text"} onChange={(event) => set(event.target.value)} />
            )}
            {errors[field.name] && (
              <p id={`${id}-error`} className={classes.error}>
                {errors[field.name]}
              </p>
            )}
          </div>
        );
      })}
      <div className="@xl:col-span-2">
        <button type="submit" className={classes.button}>
          {submit}
        </button>
      </div>
    </form>
  );
}

/* ------------------------------------------------------------------ */
/* Numbers that count up when they scroll into view                    */
/* ------------------------------------------------------------------ */

export function CountUp({ to, suffix = "", duration = 1400 }: { to: number; suffix?: string; duration?: number }) {
  const still = useContext(DemoStill);
  const node = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = node.current;
    if (!element || still) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    element.textContent = `0${suffix}`;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const started = performance.now();
        const step = (now: number) => {
          const progress = Math.min(1, (now - started) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          element.textContent = `${Math.round(to * eased)}${suffix}`;
          if (progress < 1) frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
      },
      { threshold: 0.6 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      element.textContent = `${to}${suffix}`;
    };
  }, [to, suffix, duration, still]);

  return (
    <span ref={node}>
      {to}
      {suffix}
    </span>
  );
}
