"use client";

import Link from "next/link";
import Section from "../components/layout/Section";
import SectionHeading from "../components/ui/SectionHeading";
import BentoGrid from "../components/ui/BentoGrid";
import BentoCard from "../components/ui/BentoCard";
import TagBadge from "../components/ui/TagBadge";
import { projects } from "../lib/constants";

export default function ProjectsPage() {
  return (
    <div className="pt-24">
      <Section id="all-projects">
        <SectionHeading
          title="Projects"
          subtitle="Everything I've built"
        />
        <BentoGrid>
          {projects.map((project, i) => {
            const isInternal =
              project.href && project.href !== "#" && project.href.startsWith("/");
            return (
              <BentoCard
                key={project.title}
                colSpan={i === 0 ? 2 : 1}
                className={isInternal ? "hover:border-violet/50" : ""}
              >
                {isInternal && (
                  <Link
                    href={project.href!}
                    aria-label={project.title}
                    className="absolute inset-0 z-10"
                  />
                )}
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-foreground/50 mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="relative z-20">
                  <p className="text-xs font-mono uppercase tracking-wider text-foreground/40 mb-2">
                    Tech used
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <TagBadge key={tag} tag={tag} />
                    ))}
                  </div>
                </div>
              </BentoCard>
            );
          })}
        </BentoGrid>
      </Section>
    </div>
  );
}
