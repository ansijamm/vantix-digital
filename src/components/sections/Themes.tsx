import { site } from "@/content/site";
import { regularThemes, seasonalThemes } from "@/content/themes";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ThemeCard } from "@/components/themes/ThemeCard";

/** Home page: the four themes at a glance. */
export function Themes() {
  const regular = regularThemes();
  const seasonal = seasonalThemes();

  return (
    <section id="themes" aria-labelledby="themes-title" className="section-pad relative">
      <div className="shell">
        <SectionHeader
          index="04"
          label="Themes"
          id="themes-title"
          title={
            <>
              Four themes. Pick a starting point, then make it <em className="accent">yours.</em>
            </>
          }
          intro="Each theme is a complete design you can try before you choose. We then shape it around your brand, your words and the features you need."
        />

        <ul className="mt-14 grid gap-5 md:mt-20 lg:grid-cols-3">
          {regular.map((theme, index) => (
            <li key={theme.id}>
              <Reveal delay={index * 0.07} className="h-full">
                <ThemeCard theme={theme} />
              </Reveal>
            </li>
          ))}
        </ul>

        {seasonal.map((theme) => (
          <Reveal key={theme.id} className="mt-5">
            <ThemeCard theme={theme} wide />
          </Reveal>
        ))}

        <Reveal className="mt-12 flex flex-wrap items-center gap-4">
          <ButtonLink href={site.cta.href}>{site.cta.label}</ButtonLink>
          <ButtonLink href="/themes" variant="ghost" arrow={false}>
            Compare the four themes
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
