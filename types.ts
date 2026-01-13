
export enum ModuleType {
  THEORY = 'Theory',
  PRACTICE = 'Practice',
  SCIENCE = 'Science',
  COMMUNITY = 'Community'
}

export interface UserProfile {
  name: string;
  level: 'Iniciante' | 'Intermediário' | 'Avançado';
  instrument: string;
  streak: number;
  totalPracticeTime: number; // in minutes
}

export interface LearningModule {
  id: string;
  title: string;
  description: string;
  duration: string;
  type: ModuleType;
  completed: boolean;
}

export interface PracticeSession {
  date: string;
  duration: number;
  focus: string;
  bpm: number;
}
