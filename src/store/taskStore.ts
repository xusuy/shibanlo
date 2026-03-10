import { create } from 'zustand';
import type { Task, Category, Priority } from '../types';

interface TaskStore {
  tasks: Task[];
  addTask: (text: string, priority?: Priority, category?: Category) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  moveTask: (fromIndex: number, toIndex: number) => void;
}

export const useTaskStore = create<TaskStore>((set) => ({
  tasks: [],
  addTask: (text: string, priority?: Priority, category?: Category) =>
    set((state) => ({
      tasks: [
        ...state.tasks,
        {
          id: crypto.randomUUID(),
          text,
          completed: false,
          createdAt: new Date(),
          priority,
          category,
        },
      ],
    })),
  toggleTask: (id: string) =>
    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      ),
    })),
  deleteTask: (id: string) =>
    set((state) => ({
      tasks: state.tasks.filter((task) => task.id !== id),
    })),
  moveTask: (fromIndex: number, toIndex: number) =>
    set((state) => {
      const newTasks = [...state.tasks];
      const [removed] = newTasks.splice(fromIndex, 1);
      newTasks.splice(toIndex, 0, removed);
      return { tasks: newTasks };
    }),
}));
