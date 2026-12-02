import { formatPrice, themePricing } from "@/content/pricing";
import type { Theme } from "@/content/themes";
import { TransitionLink } from "@/components/layout/TransitionLink";
import { ThemeThumb } from "./ThemeDemo";

/** One theme in the store: live thumbnail, name, starting price, link to its page. */
export function ThemeCard({ theme, wide = false }: { theme: Theme; wide?: boolean }) {
  const pricing = themePricing[theme.id];

  return (
    <TransitionLink
      href={`/themes/${theme.id}`}
      className={`group block overflow-hidden rounded-2xl border bg-charcoal/70 transition-[border-color,translate] duration-500 ease-expo hover:-translate-y-1 ${
        theme.seasonal ? "border-[#d9b56a]/35 hover:border-[#d9b56a]/70" : "border-white/10 hover:border-white/30"
      } ${wide ? "md:grid md:grid-cols-2" : ""}`}
    >
      <div className="overflow-hidden border-b border-white/10 md:border-b-0">
        <div className="transition-transform duration-700 ease-expo group-hover:scale-[1.03]">
          <ThemeThumb id={theme.id} />
        </div>
      </div>

      <div className={`flex flex-col p-6 md:p-8 ${wide ? "md:justify-center md:border-l md:border-white/10" : ""}`}>
        <p className={`eyebrow ${theme.seasonal ? "!text-[#e6c98a]" : ""}`}>{theme.seasonal ? theme.seasonal.label : theme.tier}</p>
        <h3 className="mt-3 text-[1.7rem] font-light leading-tight tracking-[-0.02em] text-snow">{theme.name}</h3>
        <p className="mt-3 leading-relaxed text-ash">{theme.tagline}</p>
        <div className="mt-6 flex items-end justify-between gap-4 border-t border-white/10 pt-5">
          <p>
            <span className="block text-xs text-ash">From</span>
            <span className="text-2xl font-light tracking-[-0.02em] text-snow">{formatPrice(pricing.from)}</span>
          </p>
          <span className="link-line inline-flex items-center gap-2 text-sm text-platinum">
            View and try it
            <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
              <path d="M0 5h12M8.5 1.25 12.25 5 8.5 8.75" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          </span>
        </div>
      </div>
    </TransitionLink>
  );
}
