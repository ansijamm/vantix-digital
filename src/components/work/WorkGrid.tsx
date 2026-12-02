"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import type { Project } from "@/content/projects";
import { useMediaQuery } from "@/lib/pointer";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectCard } from "./ProjectCard";

/** Two staggered columns. On wide screens the right column drifts against the scroll. */
export function WorkGrid({ projects }: { projects: Project[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const wide = useMediaQuery("(min-width: 768px)");
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], [70, -70]);
  const parallax = wide && !reduceMotion;

  return (
    <div ref={ref} className="mt-14 grid gap-x-8 gap-y-16 md:mt-20 md:grid-cols-2 md:gap-x-10 md:gap-y-24">
      {projects.map((project, index) => {
        const right = index % 2 === 1;
        return (
          <motion.div key={project.slug} style={{ y: parallax && right ? drift : 0 }} className={right ? "md:mt-32" : ""}>
            <Reveal>
              <ProjectCard project={project} />
            </Reveal>
          </motion.div>
        );
      })}
    </div>
  );
}
