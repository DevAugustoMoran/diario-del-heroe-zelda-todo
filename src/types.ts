export type TaskType = 'trabajo' | 'casa' | 'negocios';

export interface Task {
  id: string;
  title: string;
  description: string;
  type: TaskType;
  gameId: string;
  completed: boolean;
  createdAt: number;
}

export interface Game {
  id: string;
  title: string;
  year: number;
  platform: string;
  /** Color de acento del juego (solo decorativo, sin arte oficial). */
  accent: string;
  accent2: string;
  /** Metas sugeridas relacionadas con el juego. */
  goals: string[];
}

export const TYPE_INFO: Record<TaskType, { label: string; icon: string; color: string }> = {
  trabajo: { label: 'Trabajo', icon: '⚔️', color: '#b8452f' },
  casa: { label: 'Casa', icon: '🏡', color: '#3f8f5a' },
  negocios: { label: 'Negocios', icon: '💎', color: '#2f7fb8' },
};
