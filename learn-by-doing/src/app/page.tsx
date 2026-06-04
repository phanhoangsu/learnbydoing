import { HeroSection } from "@/components/sections/HeroSection";
import { ProblemSection } from "@/components/sections/ProblemSection";
import { FeatureSection } from "@/components/sections/FeatureSection";
import { AiCoachSection } from "@/components/sections/AiCoachSection";
import { QuizSection } from "@/components/sections/QuizSection";
import { ResourceSection } from "@/components/sections/ResourceSection";
import { SuccessStoriesSection } from "@/components/sections/SuccessStoriesSection";
import { BookingSection } from "@/components/sections/BookingSection";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/layout/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <ProblemSection />
      <FeatureSection />
      <AiCoachSection />
      <QuizSection />
      <ResourceSection />
      <SuccessStoriesSection />
      <BookingSection />
      <Footer />
    </main>
  );
}
