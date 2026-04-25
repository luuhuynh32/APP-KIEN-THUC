export interface Question {
  question: string;
  options: string[];
  correctAnswer: string;
  type: 'multiple_choice' | 'true_false';
  image_prompt: string;
}

export type AppState = 'selection' | 'quiz' | 'results';