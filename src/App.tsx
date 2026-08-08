/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { IntroSequence } from './components/ui/IntroSequence';
import { CustomCursor } from './components/ui/CustomCursor';
import { Navbar } from './components/ui/Navbar';
import { CanvasContainer } from './components/3d/CanvasContainer';

import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { EducationSection } from './components/sections/EducationSection';
import { CertificationsSection } from './components/sections/CertificationsSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { AILabSection } from './components/sections/AILabSection';
import { RoboticsSection } from './components/sections/RoboticsSection';
import { JourneySection } from './components/sections/JourneySection';
import { ContactSection } from './components/sections/ContactSection';

export default function App() {
  const [showIntro, setShowIntro] = useState<boolean>(true);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [hoveredCore, setHoveredCore] = useState<boolean>(false);
  const [robotStep, setRobotStep] = useState<number>(0);

  useEffect(() => {
    // Check if intro skip is saved
    const skipped = localStorage.getItem('alok_intro_skipped');
    if (skipped === 'true') {
      setShowIntro(false);
    }
  }, []);

  const handleIntroComplete = () => {
    setShowIntro(false);
    localStorage.setItem('alok_intro_skipped', 'true');
  };

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Observe active section on scroll
  useEffect(() => {
    const sections = [
      'hero',
      'about',
      'skills',
      'experience',
      'education',
      'certifications',
      'projects',
      'ailab',
      'robotics',
      'journey',
      'contact',
    ];

    const handleScroll = () => {
      const scrollPos = window.scrollY + 250;
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Determine 3D Canvas mode based on active section
  const canvasMode =
    activeSection === 'hero'
      ? 'hero'
      : activeSection === 'skills' || activeSection === 'ailab'
      ? 'technodes'
      : activeSection === 'robotics'
      ? 'robotics'
      : 'space-only';

  return (
    <div className="relative min-h-screen bg-black text-slate-100 selection:bg-cyan-500 selection:text-black">
      {/* Custom Cyber Target Cursor */}
      <CustomCursor />

      {/* Cinematic Intro Sequence */}
      {showIntro ? (
        <IntroSequence onComplete={handleIntroComplete} />
      ) : (
        <>
          {/* Top Floating Navbar */}
          <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

          {/* Fixed Background 3D Canvas Scene */}
          <div className="fixed inset-0 pointer-events-none z-0">
            <CanvasContainer
              mode={canvasMode}
              onHoverCore={setHoveredCore}
              robotStep={robotStep}
            />
          </div>

          {/* Main Scrollable Content */}
          <main className="relative z-10 space-y-12">
            <HeroSection onNavigate={handleNavigate} onHoverCore={setHoveredCore} />
            <AboutSection />
            <SkillsSection />
            <ExperienceSection />
            <EducationSection />
            <CertificationsSection />
            <ProjectsSection />
            <AILabSection />
            <RoboticsSection onStepChange={setRobotStep} />
            <JourneySection />
            <ContactSection />
          </main>
        </>
      )}
    </div>
  );
}
