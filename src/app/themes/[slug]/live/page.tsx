import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTheme, themes } from "@/content/themes";
import { LiveExample } from "@/components/themes/LiveExample";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return themes.map((theme) => ({ slug: theme.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const theme = getTheme(slug);
  if (!theme) return {};
  return {
    title: `${theme.name}: full-screen example`,
    description: `The ${theme.name} example website at full size, with sample content.`,
    alternates: { canonical: `/themes/${theme.id}` },
    // The example is sample content, so search engines are pointed at the theme page instead.
    robots: { index: false, follow: true },
  };
}

export default async function LiveThemePage({ params }: Props) {
  const { slug } = await params;
  const theme = getTheme(slug);
  if (!theme || theme.status !== "available") notFound();

  return (
    <div className="min-h-svh">
      <h1 className="sr-only">{theme.name}: full-screen example</h1>
      <LiveExample id={theme.id} name={theme.name} />
    </div>
  );
}
