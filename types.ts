export interface QuizData {
  question: string;
  options: string[];
  correctAnswerIndex: number;
}

export interface KnowledgeResponse {
  title: string;
  summary: string;
  facts: string[];
  quiz: QuizData;
}

export enum LoadingState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}