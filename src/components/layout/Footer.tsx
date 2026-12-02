import { site } from "@/content/site";
import { ContactDetails } from "@/components/contact/ContactDetails";
import { ButtonLink } from "@/components/ui/Button";
import { TransitionLink } from "./TransitionLink";
import { BackToTop, CurrentYear, FooterWordmark } from "./FooterParts";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.07] bg-carbon">
      <div className="shell pt-20 md:pt-28">
        <div className="grid gap-14 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5">
            <img
              src="/brand/vantlix-digital-logo-horizontal-silver.svg"
              alt="Vantlix Digital"
              width={322}
              height={32}
              className="h-8 w-auto max-w-full"
            />
            <p className="mt-7 max-w-sm leading-relaxed text-ash">
              Premium website design and development for businesses that want to be remembered.
            </p>
            <ButtonLink href={site.cta.href} className="mt-9">
              {site.cta.label}
            </ButtonLink>
          </div>

          <nav aria-label="Footer" className="md:col-span-3 md:col-start-7">
            <h2 className="eyebrow">Navigate</h2>
            <ul className="mt-6 space-y-3.5">
              {[...site.nav, { label: "Contact", href: "/#contact" }].map((item) => (
                <li key={item.href}>
                  <TransitionLink href={item.href} className="link-line text-platinum hover:text-snow">
                    {item.label}
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <h2 className="eyebrow sr-only">Contact</h2>
            <ContactDetails compact />

            {site.social.length > 0 && (
              <>
                <h2 className="eyebrow mt-10">Follow</h2>
                <ul className="mt-6 space-y-3.5">
                  {site.social.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-line text-platinum hover:text-snow"
                      >
                        {item.label}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>

        <FooterWordmark />

        <div className="flex flex-col gap-4 border-t border-white/[0.07] py-8 text-sm text-ash sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CurrentYear /> {site.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-8">
            <TransitionLink href="/privacy" className="link-line text-ash hover:text-snow">
              Privacy
            </TransitionLink>
            <BackToTop />
          </div>
        </div>
      </div>
    </footer>
  );
}
