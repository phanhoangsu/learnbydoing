import { Bot, Zap, Shield, Clock } from "lucide-react";
import { SectionTitle } from "../ui/SectionTitle";
import { ChatWidget } from "../ui/ChatWidget";

const features = [
  {
    icon: Zap,
    title: "Instant Answers",
    description: "Get real career advice in seconds, not days.",
  },
  {
    icon: Shield,
    title: "Expert Knowledge",
    description: "Powered by GPT — trained on career best practices.",
  },
  {
    icon: Clock,
    title: "Available 24/7",
    description: "Ask questions anytime, wherever you are.",
  },
];

export function AiCoachSection() {
  return (
    <section id="ai-coach" className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <SectionTitle
          badge="AI-Powered Coaching"
          title="Your Personal Career Coach — Always On"
          subtitle="Get instant, personalized career advice. Ask anything about CVs, interviews, career paths, and workplace skills."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left: Info */}
          <div className="order-2 lg:order-1">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-xl">
                <Bot className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-white font-bold text-xl">AI Career Coach</h3>
                <p className="text-gray-400 text-sm">
                  By LEARN BY DOING · GPT-Powered
                </p>
              </div>
            </div>

            <p className="text-gray-300 leading-relaxed mb-8">
              Our AI Career Coach is trained to help students and young
              professionals navigate their career journey. Whether you're writing
              your first CV, preparing for an interview, or figuring out your
              career direction — it's here to guide you.
            </p>

            <div className="space-y-4 mb-8">
              {features.map((item, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">
                      {item.title}
                    </p>
                    <p className="text-gray-400 text-sm">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white/5 rounded-2xl border border-white/10 p-5">
              <p className="text-xs text-gray-500 mb-3 font-semibold uppercase tracking-wider">
                Try asking:
              </p>
              <div className="space-y-2">
                {[
                  "How can I improve my CV?",
                  "What skills do I need for my first job?",
                  "How can I prepare for an interview?",
                  "How can I improve teamwork skills?",
                ].map((q) => (
                  <div
                    key={q}
                    className="flex items-center gap-2 text-sm text-gray-300"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0"></span>
                    {q}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Chat widget */}
          <div className="order-1 lg:order-2">
            <ChatWidget />
          </div>
        </div>
      </div>
    </section>
  );
}
