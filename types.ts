
export interface Question {
  id: number;
  text: string;
  options: Option[];
}

export interface Option {
  id: string;
  text: string;
  score: number;
}

export interface QuizResult {
  score: number;
  label: string;
  description: string;
  analysis?: string;
}

export type AppState = 'HOME' | 'QUIZ' | 'RESULT';
