export type Priority = 'low' | 'medium' | 'high';

export type Category = 'work' | 'personal' | 'other';

export interface Task {
  id: string;
  text: string;
  completed: boolean;
  createdAt: Date;
  priority?: Priority;
  category?: Category;
}
