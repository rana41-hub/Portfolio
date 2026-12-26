import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { CertificationsSection } from '@/components/sections/CertificationsSection';
import { ContributedProjectsSection } from '@/components/sections/ContributedProjectsSection';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { HeroSection } from '@/components/sections/HeroSection';
import { ManifestoSection } from '@/components/sections/ManifestoSection';
import { PhilosophySection } from '@/components/sections/PhilosophySection';
import { ShippedWorkSection } from '@/components/sections/ShippedWorkSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { ToolkitSection } from '@/components/sections/ToolkitSection';

export default function Home() {
  return (
    <>
      <div id="top" />
      <Navbar />
      <main>
        <HeroSection />
        <PhilosophySection />
        <ShippedWorkSection />
        <ContributedProjectsSection />
        <ExperienceSection />
        <ManifestoSection />
        <ToolkitSection />
        <CertificationsSection />
        <TestimonialsSection />
        <Footer />
      </main>
    </>
  );
}
