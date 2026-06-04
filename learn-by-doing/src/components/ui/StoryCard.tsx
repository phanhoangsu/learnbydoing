"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { Story } from "@/types";

interface StoryCardProps {
  story: Story;
  index: number;
}

export function StoryCard({ story, index }: StoryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-white/20 transition-all duration-300 flex flex-col"
    >
      <Quote className="w-8 h-8 text-blue-400/60 mb-4" />

      <p className="text-gray-300 text-sm leading-relaxed italic flex-1 mb-6">
        &ldquo;{story.quote}&rdquo;
      </p>

      <div className="pt-4 border-t border-white/10">
        <div className="flex items-center gap-3 mb-3">
          <div
            className={`w-10 h-10 rounded-full bg-gradient-to-br ${story.color} flex items-center justify-center font-bold text-white text-sm flex-shrink-0`}
          >
            {story.initials}
          </div>
          <div>
            <p className="text-white font-semibold text-sm">{story.name}</p>
            <p className="text-gray-500 text-xs">{story.role}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-400"></div>
          <p className="text-green-300 text-xs font-medium">{story.result}</p>
        </div>
      </div>
    </motion.div>
  );
}
