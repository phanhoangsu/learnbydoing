// Feature types
export interface Feature {
  id: string;
  icon: string;
  title: string;
  description: string;
  color: string;
}

// Quiz types
export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  topic: string;
}

export interface QuizResult {
  score: number;
  total: number;
  level: "Beginner" | "Developing" | "Job Ready";
  recommendations: string[];
}

// Resource types
export interface Resource {
  id: string;
  icon: string;
  title: string;
  description: string;
  category: string;
  fileType: string;
}

// Story types
export interface Story {
  id: string;
  name: string;
  role: string;
  quote: string;
  result: string;
  avatar: string;
  initials: string;
  color: string;
}

// Chat types
export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export interface ChatRequest {
  message: string;
}

export interface ChatResponse {
  answer: string;
}

// Registration types
export interface RegistrationRequest {
  fullName: string;
  email: string;
  phone: string;
  currentStatus: string;
  skillNeed: string;
  message: string;
}

export interface RegistrationResponse {
  success: boolean;
  message: string;
}

// Problem section
export interface Problem {
  id: string;
  icon: string;
  title: string;
  description: string;
}

// Trust badge
export interface TrustBadge {
  icon: string;
  label: string;
}
