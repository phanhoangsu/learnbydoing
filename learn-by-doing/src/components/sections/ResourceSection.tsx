import { resourcesData } from "@/data/resources.data";
import { SectionTitle } from "../ui/SectionTitle";
import { ResourceCard } from "../ui/ResourceCard";

export function ResourceSection() {
  return (
    <section id="resources" className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <SectionTitle
          badge="Free Resources"
          title="Tools to Accelerate Your Career"
          subtitle="Download our free guides, templates, and checklists to kickstart your professional journey."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {resourcesData.map((resource, index) => (
            <ResourceCard key={resource.id} resource={resource} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
