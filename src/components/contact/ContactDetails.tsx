"use client";

import { useState } from "react";
import { site } from "@/content/site";

/** Copies a short piece of text (the Discord username) and confirms it for a moment. */
function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard access can be refused. The username is visible, so nothing is lost.
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="rounded-full border border-white/15 px-2.5 py-1 text-xs text-ash transition-colors hover:border-white/40 hover:text-snow"
    >
      <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
      <span className="sr-only"> {label}</span>
    </button>
  );
}

/**
 * Email, phone, Instagram and Discord, exactly as supplied in src/content/site.ts.
 * `compact` is the smaller version used in the footer.
 */
export function ContactDetails({ compact = false }: { compact?: boolean }) {
  const { contact, email } = site;
  const value = compact ? "text-platinum hover:text-snow" : "text-lg font-light text-snow md:text-xl";
  const row = compact ? "" : "border-t border-white/[0.12] py-4";

  return (
    <dl className={compact ? "space-y-4" : ""}>
      <div className={row}>
        <dt className="eyebrow">Email</dt>
        <dd className="mt-1.5">
          <a href={`mailto:${email}`} className={`link-line break-all ${value}`}>
            {email}
          </a>
        </dd>
      </div>
      <div className={row}>
        <dt className="eyebrow">Phone</dt>
        <dd className="mt-1.5">
          <a href={contact.phone.href} className={`link-line ${value}`}>
            {contact.phone.display}
          </a>
        </dd>
      </div>
      <div className={row}>
        <dt className="eyebrow">Instagram</dt>
        <dd className="mt-1.5">
          <a href={contact.instagram.href} target="_blank" rel="noopener noreferrer" className={`link-line ${value}`}>
            {contact.instagram.handle}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </dd>
      </div>
      <div className={row}>
        <dt className="eyebrow">Discord</dt>
        <dd className="mt-1.5 flex items-center gap-3">
          <span className={compact ? "text-platinum" : value}>{contact.discord.username}</span>
          <CopyButton value={contact.discord.username} label="Discord username" />
        </dd>
      </div>
    </dl>
  );
}
