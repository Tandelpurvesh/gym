import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PillarsSection } from './components/PillarsSection';
import { ProgramsSection } from './components/ProgramsSection';
import { SpaceSection } from './components/SpaceSection';
import { TrainingJourneySection } from './components/TrainingJourneySection';
import { VisitSection } from './components/VisitSection';

export default function App() {
  const scrollToVisit = () => {
    const target = document.getElementById('book-trial');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="min-h-screen bg-[#07080A] text-[#F4F5F7]">
      <Navbar onBookTrial={scrollToVisit} />

      <main>
        <HeroSection />
        <TrainingJourneySection />
        <PillarsSection />
        <ProgramsSection />
        <SpaceSection />
        <VisitSection />
      </main>

      <Footer />
    </div>
  );
}
