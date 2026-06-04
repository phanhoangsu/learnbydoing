"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, RotateCcw, Trophy, Target } from "lucide-react";
import { QuizCard } from "../ui/QuizCard";
import { SectionTitle } from "../ui/SectionTitle";
import { Button } from "../ui/Button";
import { quizQuestions, quizLevels } from "@/data/quiz.data";
import { QuizResult } from "@/types";

export function QuizSection() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(
    Array(quizQuestions.length).fill(null)
  );
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [result, setResult] = useState<QuizResult | null>(null);

  const handleSelect = (index: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = index;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
    }
  };

  const handleSubmit = () => {
    let score = 0;
    answers.forEach((answer, index) => {
      if (answer === quizQuestions[index].correctIndex) {
        score++;
      }
    });

    let level: QuizResult["level"];
    let recommendations: string[];

    if (score <= quizLevels.beginner.max) {
      level = "Beginner";
      recommendations = quizLevels.beginner.recommendations;
    } else if (score <= quizLevels.developing.max) {
      level = "Developing";
      recommendations = quizLevels.developing.recommendations;
    } else {
      level = "Job Ready";
      recommendations = quizLevels.jobReady.recommendations;
    }

    setResult({ score, total: quizQuestions.length, level, recommendations });
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setCurrentQuestion(0);
    setAnswers(Array(quizQuestions.length).fill(null));
    setIsSubmitted(false);
    setResult(null);
  };

  const answeredCount = answers.filter((a) => a !== null).length;
  const allAnswered = answeredCount === quizQuestions.length;
  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;

  const levelColors = {
    Beginner: "from-orange-500 to-red-500",
    Developing: "from-blue-500 to-cyan-500",
    "Job Ready": "from-green-500 to-teal-500",
  };

  const levelBadgeColors = {
    Beginner: "bg-orange-500/20 text-orange-300 border-orange-500/30",
    Developing: "bg-blue-500/20 text-blue-300 border-blue-500/30",
    "Job Ready": "bg-green-500/20 text-green-300 border-green-500/30",
  };

  return (
    <section id="quiz" className="py-20 px-4 relative">
      <div className="max-w-4xl mx-auto">
        <SectionTitle
          badge="Free Skills Assessment"
          title="Discover Your Career Readiness"
          subtitle="Answer 7 quick questions and get a personalized learning path in under 3 minutes."
        />

        <AnimatePresence mode="wait">
          {!isSubmitted ? (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8"
            >
              {/* Progress bar */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs text-gray-500">
                    Question {currentQuestion + 1} of {quizQuestions.length}
                  </span>
                  <span className="text-xs text-gray-500">
                    {answeredCount}/{quizQuestions.length} answered
                  </span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </div>

              {/* Question */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentQuestion}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <QuizCard
                    question={quizQuestions[currentQuestion]}
                    questionNumber={currentQuestion + 1}
                    totalQuestions={quizQuestions.length}
                    selectedAnswer={answers[currentQuestion]}
                    onSelect={handleSelect}
                  />
                </motion.div>
              </AnimatePresence>

              {/* Navigation */}
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/10">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handlePrev}
                  disabled={currentQuestion === 0}
                  className="border-white/20 text-white hover:bg-white/10"
                >
                  Previous
                </Button>

                {currentQuestion < quizQuestions.length - 1 ? (
                  <Button
                    size="sm"
                    onClick={handleNext}
                    disabled={answers[currentQuestion] === null}
                    className="flex items-center gap-2"
                  >
                    Next
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    onClick={handleSubmit}
                    disabled={!allAnswered}
                    className="flex items-center gap-2"
                  >
                    <Trophy className="w-4 h-4" />
                    See My Results
                  </Button>
                )}
              </div>

              {/* Question dots */}
              <div className="flex justify-center gap-2 mt-6">
                {quizQuestions.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentQuestion(i)}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-200 ${
                      i === currentQuestion
                        ? "bg-blue-400 scale-125"
                        : answers[i] !== null
                        ? "bg-blue-600"
                        : "bg-white/20"
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8"
            >
              {result && (
                <>
                  <div className="text-center mb-8">
                    <div
                      className={`w-20 h-20 rounded-full bg-gradient-to-br ${
                        levelColors[result.level]
                      } flex items-center justify-center mx-auto mb-4 shadow-xl`}
                    >
                      <Trophy className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-3xl font-bold text-white mb-2">
                      {result.score}/{result.total} Correct
                    </h3>
                    <span
                      className={`inline-block px-4 py-1.5 rounded-full text-sm font-bold border ${
                        levelBadgeColors[result.level]
                      } mb-4`}
                    >
                      {result.level}
                    </span>
                    <p className="text-gray-300 text-sm max-w-lg mx-auto">
                      {result.level === "Beginner" &&
                        quizLevels.beginner.description}
                      {result.level === "Developing" &&
                        quizLevels.developing.description}
                      {result.level === "Job Ready" &&
                        quizLevels.jobReady.description}
                    </p>
                  </div>

                  <div className="bg-white/5 rounded-xl border border-white/10 p-6 mb-8">
                    <div className="flex items-center gap-2 mb-4">
                      <Target className="w-5 h-5 text-blue-400" />
                      <h4 className="text-white font-bold">
                        Your Recommended Learning Path
                      </h4>
                    </div>
                    <ul className="space-y-3">
                      {result.recommendations.map((rec, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span className="w-6 h-6 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                            {i + 1}
                          </span>
                          <span className="text-gray-300 text-sm">{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button
                      className="flex-1"
                      onClick={() => {
                        const el = document.getElementById("booking");
                        el?.scrollIntoView({ behavior: "smooth" });
                      }}
                    >
                      Book a Coaching Session
                    </Button>
                    <Button
                      variant="outline"
                      className="flex-1 border-white/20 text-white hover:bg-white/10"
                      onClick={handleReset}
                    >
                      <RotateCcw className="w-4 h-4 mr-2" />
                      Retake Quiz
                    </Button>
                  </div>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
