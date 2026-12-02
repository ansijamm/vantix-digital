import type { Metadata } from "next";
import { site } from "@/content/site";

/**
 * Privacy notice.
 *
 * This page describes what the website actually does with information, as it
 * is built today. It is a plain-language draft: have it reviewed before launch,
 * and update it whenever you add analytics, a new form or another service.
 */

export const metadata: Metadata = {
  title: "Privacy",
  description: "What information the Vantix Digital website collects, why, and how to ask for it to be removed.",
  alternates: { canonical: "/privacy" },
};

const sections: { title: string; paragraphs: string[]; items?: string[] }[] = [
  {
    title: "What we collect",
    paragraphs: ["We only collect what you choose to send us through the forms on this website."],
    items: [
      "Ask a question: your name, email address, and your message. Company, the service you need and your timeline are optional.",
      "Place an order: your name and email address, the options you chose, your description of the project, and anything optional you add: business name, phone number, links to websites you like and reference pictures.",
    ],
  },
  {
    title: "What we use it for",
    paragraphs: [
      "To reply to you, to prepare a quote and to carry out a project if you decide to work with us. We do not sell your information, share it for advertising or add you to a mailing list.",
    ],
  },
  {
    title: "Where it goes",
    paragraphs: [
      "When you send a form, its contents are stored by the company that hosts this website (Netlify), in a private inbox that only we can open, so that no order or question is lost. We are also sent an email telling us it has arrived. That inbox is not part of the public website and cannot be opened by visitors. Reference pictures are kept with your order. They are never published.",
      "The company that hosts this website processes technical information needed to deliver pages, such as your network address, as any web host does.",
    ],
  },
  {
    title: "Cookies and tracking",
    paragraphs: [
      "This website sets no cookies and uses no advertising or tracking tools. It remembers one thing in your browser for the length of your visit: that you have already seen the opening animation. That note stays on your device and is deleted when you close the tab.",
    ],
  },
  {
    title: "Payments",
    paragraphs: [
      "If you pay us online, you do so on a secure checkout page run by our payment provider. Your card details are entered there. We never see or store them.",
    ],
  },
  {
    title: "How long we keep it",
    paragraphs: [
      "We keep your messages for as long as we need them to deal with your inquiry or project, and to keep ordinary business records afterwards.",
    ],
  },
  {
    title: "Your choices",
    paragraphs: [
      `You can ask us what information we hold about you, ask us to correct it or ask us to delete it. Write to ${site.email} and we will reply within one business day.`,
    ],
  },
];

export default function PrivacyPage() {
  return (
    <article className="relative pb-28 pt-[calc(var(--header-h)+4rem)] md:pt-[calc(var(--header-h)+6rem)]">
      <div className="hero-light" aria-hidden="true" />
      <div className="shell">
        <p className="eyebrow intro-fade">Privacy</p>
        <h1 className="mt-5 max-w-3xl text-[clamp(2.4rem,6vw,4.5rem)] font-light leading-[1.03] tracking-[-0.035em] text-snow">
          <span className="intro-line">
            <span>
              Your information, <em className="accent">plainly.</em>
            </span>
          </span>
        </h1>
        <p className="intro-fade mt-6 max-w-2xl text-lg leading-relaxed text-ash">
          {site.name} collects as little as it can. This page explains what, why and how to have it removed.
        </p>

        <div className="mt-16 max-w-3xl">
          {sections.map((section) => (
            <section key={section.title} className="border-t border-white/[0.12] py-9">
              <h2 className="text-2xl font-light tracking-[-0.02em] text-snow">{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-4 leading-relaxed text-ash">
                  {paragraph}
                </p>
              ))}
              {section.items && (
                <ul className="mt-4 space-y-3">
                  {section.items.map((item) => (
                    <li key={item} className="flex gap-3 leading-relaxed text-ash">
                      <svg className="mt-[0.55rem] shrink-0" width="7" height="7" viewBox="0 0 9 9" aria-hidden="true">
                        <path d="M4.5 0 9 4.5 4.5 9 0 4.5Z" fill="#9c9ea5" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <section className="border-t border-white/[0.12] py-9">
            <h2 className="text-2xl font-light tracking-[-0.02em] text-snow">Contact</h2>
            <p className="mt-4 leading-relaxed text-ash">
              Questions about this page:{" "}
              <a href={`mailto:${site.email}`} className="link-line break-all text-platinum hover:text-snow">
                {site.email}
              </a>
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
