"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import Section from "../layout/Section";
import SectionHeading from "../ui/SectionHeading";
import BentoGrid from "../ui/BentoGrid";
import BentoCard from "../ui/BentoCard";
import { skillCategories } from "@/app/lib/constants";
import { staggerFadeUp } from "@/app/lib/animations";
import TagBadge from "../ui/TagBadge";

export default function SkillsGrid() {
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!gridRef.current) return;
    const cards = gridRef.current.querySelectorAll("[data-card]");
    staggerFadeUp(gridRef.current, Array.from(cards), { stagger: 0.12 });
  });

  return (
    <Section id="skills">
      <SectionHeading
        title="Skills & Tools"
        subtitle="Technologies I work with"
      />
      <div ref={gridRef}>
        <BentoGrid>
          {skillCategories.map((cat) => (
            <BentoCard key={cat.name} data-card>
              <h3 className="text-lg font-semibold text-white mb-3 mr-3">
                {cat.name}
              </h3>
              <ul className="flex flex-wrap gap-1.5">
                {cat.skills.map((skill) => (
                  <TagBadge
                    key={skill}
                    tag={skill}
                    className="mx-1"
                  />
                ))}
              </ul>
            </BentoCard>
          ))}
        </BentoGrid>
      </div>
    </Section>
  );
}
