export type MediaCondition = 'Ótima' | 'Boa' | 'Desgastada';
export type MediaStatus = 'Em Prateleira' | 'Emprestado' | 'Consumido' | 'Desejado';
export type TransactionType = 'Entrada' | 'Saída';

export interface UserStats {
  level: number;
  xp: number;
  maxXP: number;
  hp: number;
  stamina: number;
  attributes: {
    intel: number;
    vigor: number;
    wisdom: number;
    finance: number;
    core: number;
  };
}

export interface MediaItem {
  id: string;
  title: string;
  year: string;
  type: string;
  condition: MediaCondition;
  status: MediaStatus;
  acquisitionDate: string;
  rating: number;
  metadata: string;
  coverUrl: string;
}

export interface Transaction {
  id: string;
  value: number;
  type: TransactionType;
  category: string;
  date: string;
  description: string;
  xpImpact: number;
}

export interface LessonPlan {
  id: string;
  discipline: string;
  content: string;
  time: string;
  isCompleted: boolean;
}