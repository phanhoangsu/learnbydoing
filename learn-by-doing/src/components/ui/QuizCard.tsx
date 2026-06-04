"use client";

import { QuizQuestion } from "@/types";

interface QuizCardProps {
  question: QuizQuestion;
  questionNumber: number;
  totalQuestions: number;
  selectedAnswer: number | null;
  onSelect: (index: number) => void;
}

export function QuizCard({
  question,
  questionNumber,
  totalQuestions,
  selectedAnswer,
  onSelect,
}: QuizCardProps) {
  return (
    <div className="w-full">
      <div className="flex items-center gap-3 mb-4">
        <span className="text-xs font-semibold text-blue-300 bg-blue-500/20 px-3 py-1 rounded-full">
          {question.topic}
        </span>
        <span className="text-xs text-gray-500">
          Question {questionNumber} of {totalQuestions}
        </span>
      </div>

      <h3 className="text-white text-lg font-semibold mb-6 leading-relaxed">
        {question.question}
      </h3>

      <div className="space-y-3">
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => onSelect(index)}
            className={`w-full text-left px-5 py-4 rounded-xl border text-sm font-medium transition-all duration-200 ${
              selectedAnswer === index
                ? "bg-blue-600/30 border-blue-500 text-blue-200"
                : "bg-white/5 border-white/10 text-gray-300 hover:bg-white/10 hover:border-white/20"
            }`}
          >
            <span className="inline-flex items-center gap-3">
              <span
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                  selectedAnswer === index
                    ? "bg-blue-500 text-white"
                    : "bg-white/10 text-gray-400"
                }`}
              >
                {String.fromCharCode(65 + index)}
              </span>
              {option}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
