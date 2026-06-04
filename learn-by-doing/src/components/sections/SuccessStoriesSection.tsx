import { storiesData } from "@/data/stories.data";
import { SectionTitle } from "../ui/SectionTitle";
import { StoryCard } from "../ui/StoryCard";

export function SuccessStoriesSection() {
  return (
    <section id="stories" className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <SectionTitle
          badge="Student Success Stories"
          title="Real People, Real Results"
          subtitle="See how students and young professionals have transformed their careers with LEARN BY DOING."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {storiesData.map((story, index) => (
            <StoryCard key={story.id} story={story} index={index} />
          ))}
        </div>

        {/* Stats row */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: "2,000+", label: "Students Trained" },
            { value: "94%", label: "Satisfaction Rate" },
            { value: "3 Weeks", label: "Average Time to Results" },
            { value: "24/7", label: "AI Coach Available" },
          ].map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 bg-white/5 border border-white/10 rounded-2xl"
            >
              <p className="text-3xl font-extrabold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-1">
                {stat.value}
              </p>
              <p className="text-gray-400 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
