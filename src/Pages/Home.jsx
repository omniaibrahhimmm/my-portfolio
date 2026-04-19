import React from "react";
import ThemeToggle from "../Components/ThemeToggle";
import StarBackground from "../Components/StarBackground";
import Navbar from "../Components/Navbar";
import HeroSection from "../Components/HeroSection";
import AboutSection from "../Components/AboutSection";
import SkillsSection from "../Components/SkillsSection";
import { ContactSection } from "../Components/ContactSection";
import ProjectsSection from "../Components/ProjectsSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden ">
      {/* theme toggle */}
      {/* bg effects  */}
      <StarBackground />
      {/* navbar */}
      <Navbar />
      {/* main content */}
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection/>
        <ProjectsSection/>
        <ContactSection/>
      </main>
      {/* footer */}
    </div>
  );
}
