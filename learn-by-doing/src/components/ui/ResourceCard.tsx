"use client";

import { motion } from "framer-motion";
import {
  FileText,
  ClipboardList,
  Map,
  Users,
  MessageSquare,
  Clock,
  Download,
  LucideIcon,
} from "lucide-react";
import { Resource } from "@/types";

const iconMap: Record<string, LucideIcon> = {
  FileText,
  ClipboardList,
  Map,
  Users,
  MessageSquare,
  Clock,
};

const categoryColors: Record<string, string> = {
  "CV & Resume": "bg-blue-500/20 text-blue-300",
  Interview: "bg-purple-500/20 text-purple-300",
  "Career Planning": "bg-green-500/20 text-green-300",
  "Soft Skills": "bg-orange-500/20 text-orange-300",
  Productivity: "bg-teal-500/20 text-teal-300",
};

interface ResourceCardProps {
  resource: Resource;
  index: number;
}

export function ResourceCard({ resource, index }: ResourceCardProps) {
  const Icon = iconMap[resource.icon] ?? FileText;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-white/20 transition-all duration-300 flex flex-col"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-white/10 flex items-center justify-center group-hover:from-blue-500/30 group-hover:to-purple-500/30 transition-all duration-300">
          <Icon className="w-6 h-6 text-blue-300" />
        </div>
        <span className="text-xs font-semibold px-2 py-1 rounded-md bg-white/10 text-gray-400">
          {resource.fileType}
        </span>
      </div>

      <span
        className={`text-xs font-semibold px-2 py-1 rounded-full inline-block mb-3 w-fit ${
          categoryColors[resource.category] ?? "bg-gray-500/20 text-gray-300"
        }`}
      >
        {resource.category}
      </span>

      <h3 className="text-white font-bold text-base mb-2">{resource.title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed flex-1">
        {resource.description}
      </p>

      <button
        onClick={() => alert("Download coming soon! Add your file URL here.")}
        className="mt-5 w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-blue-500/30 text-blue-300 hover:bg-blue-500/20 hover:border-blue-500/50 transition-all duration-200 text-sm font-semibold"
      >
        <Download className="w-4 h-4" />
        Download Free
      </button>
    </motion.div>
  );
}
