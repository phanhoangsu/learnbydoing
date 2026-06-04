import { QuizQuestion } from "@/types";

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    topic: "Communication",
    question: "When giving a presentation at work, you should:",
    options: [
      "Read directly from your slides without making eye contact",
      "Speak clearly, make eye contact, and engage your audience",
      "Use as many technical terms as possible to sound professional",
      "Rush through to finish as quickly as possible",
    ],
    correctIndex: 1,
  },
  {
    id: 2,
    topic: "Teamwork",
    question: "A colleague disagrees with your idea during a team meeting. You should:",
    options: [
      "Ignore their comment and continue explaining your idea",
      "Get defensive and argue until they agree with you",
      "Listen carefully, acknowledge their view, and find common ground",
      "Stay silent to avoid conflict",
    ],
    correctIndex: 2,
  },
  {
    id: 3,
    topic: "Problem-Solving",
    question: "When you encounter a complex work problem you haven't seen before, you:",
    options: [
      "Wait for someone else to solve it",
      "Break it into smaller steps, research, and try solutions systematically",
      "Randomly try different approaches until something works",
      "Immediately ask your manager to handle it",
    ],
    correctIndex: 1,
  },
  {
    id: 4,
    topic: "Time Management",
    question: "You have three urgent tasks due today. How do you handle this?",
    options: [
      "Start with whichever looks most interesting",
      "Panic and ask for extensions on all three",
      "Prioritize by urgency and impact, then tackle them one at a time",
      "Do all three tasks simultaneously to save time",
    ],
    correctIndex: 2,
  },
  {
    id: 5,
    topic: "Career Readiness",
    question: "Which is the most important first step in starting your career journey?",
    options: [
      "Wait until you feel completely ready before applying for jobs",
      "Apply for every job available regardless of fit",
      "Identify your strengths, set clear goals, and build relevant skills",
      "Focus only on your academic qualifications",
    ],
    correctIndex: 2,
  },
  {
    id: 6,
    topic: "Interview Confidence",
    question: "When asked 'Tell me about yourself' in an interview, you should:",
    options: [
      "Recite your entire life history from childhood",
      "Say you're not sure what to say and ask them to skip the question",
      "Give a brief, structured summary of your background and how it relates to the role",
      "Read directly from your CV",
    ],
    correctIndex: 2,
  },
  {
    id: 7,
    topic: "CV Preparation",
    question: "What is the most effective way to write a CV?",
    options: [
      "Include every job or project you've ever done, no matter how old",
      "Tailor it to each role, highlight relevant skills, and keep it concise",
      "Use a generic template and send it to every employer",
      "Write as much as possible to impress employers",
    ],
    correctIndex: 1,
  },
];

export const quizLevels = {
  beginner: {
    min: 0,
    max: 2,
    label: "Beginner" as const,
    description: "You're at the starting line — and that's perfectly fine! Everyone starts somewhere.",
    recommendations: [
      "Start with our Communication Foundations guide",
      "Download the CV Template and build your first CV",
      "Watch our Introduction to Workplace Skills videos",
      "Complete the Interview Checklist to understand what employers look for",
    ],
  },
  developing: {
    min: 3,
    max: 5,
    label: "Developing" as const,
    description: "You have a solid foundation. With focused practice, you'll be job-ready soon.",
    recommendations: [
      "Deep-dive into the Teamwork Skill Guide",
      "Practice interview answers using our Interview Checklist",
      "Read the Career Roadmap to set clear 3-month goals",
      "Book a consultation with our AI Coach for personalized advice",
    ],
  },
  jobReady: {
    min: 6,
    max: 7,
    label: "Job Ready" as const,
    description: "Excellent! You're well-prepared for the job market. Keep sharpening your edge.",
    recommendations: [
      "Polish your CV with our professional CV Template",
      "Explore the Time Management Planner for productivity tips",
      "Share your skills with the community as a peer mentor",
      "Book a mock interview session to maximize your success rate",
    ],
  },
};
