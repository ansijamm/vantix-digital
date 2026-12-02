import { services } from "@/content/services";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";
import { Studio } from "@/components/sections/Studio";
import { Testimonials } from "@/components/sections/Testimonials";
import { Themes } from "@/components/sections/Themes";
import { Why } from "@/components/sections/Why";
import { Work } from "@/components/sections/Work";

/** The home page. Reorder or remove sections here. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee items={services.map((service) => service.title)} />
      <About />
      <Studio />
      <Services />
      <Themes />
      <Work />
      <Process />
      <Why />
      <Testimonials />
      <Faq />
      <Contact />
    </>
  );
}
