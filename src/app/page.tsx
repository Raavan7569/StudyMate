import { HeroSection } from "./components/home/hero-section";
import { LearningWorkflow } from "./components/home/learning-workflow";
import { SiteFooter } from "./components/home/site-footer";
import { SiteHeader } from "./components/home/site-header";
import { StudyModes } from "./components/home/study-modes";

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main className="flex-1">
        <HeroSection />
        <LearningWorkflow />
        <StudyModes />
      </main>

      <SiteFooter />
    </>
  );
}