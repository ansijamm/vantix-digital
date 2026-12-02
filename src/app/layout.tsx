import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { headers } from "next/headers";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { founders } from "@/content/studio";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Providers } from "@/components/layout/Providers";

// Fonts are downloaded at build time and served from this website (no requests to Google at runtime).
const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s — ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  keywords: [
    "website design",
    "website development",
    "web design agency",
    "website redesign",
    "ecommerce websites",
    "business websites",
    "website optimization",
    "Vantlix Digital",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.title,
    description: site.description,
    url: "/",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
  appleWebApp: { title: site.name },
  icons: {
    icon: [
      { url: "/brand/vantlix-digital-favicon.svg", type: "image/svg+xml" },
      { url: "/brand/favicon-48.png", type: "image/png", sizes: "48x48" },
    ],
    apple: [{ url: "/brand/apple-touch-icon.png", sizes: "180x180" }],
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#050506",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  email: site.email,
  description: site.description,
  logo: `${site.url}/brand/vantlix-digital-avatar-1024.png`,
  telephone: site.contact.phone.href.replace("tel:", ""),
  founder: founders.map((person) => ({ "@type": "Person", name: person.name, jobTitle: person.role })),
  sameAs: [site.contact.instagram.href, ...site.social.map((item) => item.href)],
};

// Runs before the page is painted. On the first page of a visit it lets the opening curtain play;
// on later pages of the same visit it switches the curtain off.
const introScript = `(function(){try{var d=document.documentElement;if(sessionStorage.getItem("vd-intro")){d.classList.add("no-intro")}else{sessionStorage.setItem("vd-intro","1")}}catch(e){}})()`;

export default async function RootLayout({ children }: { children: ReactNode }) {
  // The random value set for this request by src/proxy.ts. Reading it also makes sure every page is
  // rendered per request, which the Content Security Policy needs.
  const nonce = (await headers()).get("x-nonce") ?? undefined;

  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable} ${instrumentSerif.variable}`} suppressHydrationWarning>
      <body>
        <script nonce={nonce} dangerouslySetInnerHTML={{ __html: introScript }} />

        {/* Opening curtain. Styled and animated in globals.css. */}
        <div className="intro-curtain" aria-hidden="true">
          <img src="/brand/vantlix-digital-logo-stacked-silver.svg" alt="" width={240} height={150} />
          <span />
        </div>

        {/* Without JavaScript, show everything that would otherwise wait for a scroll animation. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>

        <a href="#main" className="skip-link">
          Skip to content
        </a>

        <Providers>
          <Header />
          <main id="main" tabIndex={-1}>
            {children}
          </main>
          <Footer />
        </Providers>

        <div className="grain" aria-hidden="true" />

        <script
          nonce={nonce}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
