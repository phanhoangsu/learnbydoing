import { featuresData } from "@/data/features.data";
import { SectionTitle } from "../ui/SectionTitle";
import { FeatureCard } from "../ui/FeatureCard";

export function FeatureSection() {
  return (
    <section id="features" className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <SectionTitle
          badge="Everything You Need"
          title="Tools Built for Real-World Success"
          subtitle="From AI coaching to skill assessments, we've built everything you need to become job-ready."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuresData.map((feature, index) => (
            <FeatureCard key={feature.id} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
