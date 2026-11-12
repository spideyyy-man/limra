import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { Admissions } from './components/sections/Admissions';
import { DayAtLimra } from './components/sections/DayAtLimra';
import { Dimensions } from './components/sections/Dimensions';
import { Hero } from './components/sections/Hero';
import { Identity } from './components/sections/Identity';
import { LearningGallery } from './components/sections/LearningGallery';
import { Milestones } from './components/sections/Milestones';
import { Potential } from './components/sections/Potential';
import { VideoProvider } from './components/ui/VideoDialog';

export default function App() {
  return (
    <VideoProvider>
      <a
        href="#story"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-gold focus:px-4 focus:py-3 focus:font-semibold focus:text-charcoal"
      >
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero />
        <Identity />
        <Dimensions />
        <LearningGallery />
        <Potential />
        <DayAtLimra />
        <Milestones />
        <Admissions />
      </main>
      <Footer />
    </VideoProvider>
  );
}
