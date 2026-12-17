import '../styles/tokens.css';
import '../styles/landing.css';
import { Navbar } from './layout/Navbar';
import { Footer } from './layout/Footer';
import { HeroSection } from './sections/HeroSection';
import { CapabilityStrip } from './sections/CapabilityStrip';
import { IntroSection } from './sections/IntroSection';
import { InteractiveShowcase } from './sections/InteractiveShowcase';
import { HowItWorksSection } from './sections/HowItWorksSection';
import { CoreCapabilitiesSection } from './sections/CoreCapabilitiesSection';
import { ExampleExperiencesSection } from './sections/ExampleExperiencesSection';
import { OpenSourceSection } from './sections/OpenSourceSection';
import { FinalCtaSection } from './sections/FinalCtaSection';

function ArchitecturalTrim() {
  return <div className="lp-walnut-trim" aria-hidden="true" />;
}

export function TimelessClassroomLanding() {
  return (
    <div className="eureka-classroom-root min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <CapabilityStrip />
        <IntroSection />
        <ArchitecturalTrim />
        <InteractiveShowcase />
        <ArchitecturalTrim />
        <HowItWorksSection />
        <ArchitecturalTrim />
        <CoreCapabilitiesSection />
        <ArchitecturalTrim />
        <ExampleExperiencesSection />
        <ArchitecturalTrim />
        <OpenSourceSection />
        <ArchitecturalTrim />
        <FinalCtaSection />
      </main>
      <Footer />
    </div>
  );
}
