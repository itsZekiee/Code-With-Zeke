"use client";

import { useState } from "react";
import { HeroSection, type RoleFilter } from "./HeroSection";
import { FeaturedWorksSection } from "./FeaturedWorksSection";
import { PlaygroundSection } from "./PlaygroundSection";
import { AboutCapabilitiesSection } from "./AboutCapabilitiesSection";
import { ExperienceSection } from "./ExperienceSection";
import { ContactSection } from "./ContactSection";
import type {
  PortfolioExperience,
  PortfolioPlaygroundItem,
  PortfolioProject,
} from "@/lib/fallback-data";

interface PortfolioWorkspaceProps {
  projects: PortfolioProject[];
  experiences: PortfolioExperience[];
  playgroundItems: PortfolioPlaygroundItem[];
}

export function PortfolioWorkspace({
  projects,
  experiences,
  playgroundItems,
}: PortfolioWorkspaceProps) {
  const [activeRole, setActiveRole] = useState<RoleFilter>("all");

  return (
    <>
      <HeroSection activeRole={activeRole} onChangeRole={setActiveRole} />
      <FeaturedWorksSection projects={projects} activeRole={activeRole} />
      <PlaygroundSection items={playgroundItems} />
      <AboutCapabilitiesSection />
      <ExperienceSection experiences={experiences} />
      <ContactSection />
    </>
  );
}
