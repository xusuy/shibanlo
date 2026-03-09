import { useState, useEffect } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { motion, AnimatePresence } from 'framer-motion';
import { Task, Priority, Category } from '../types';
import { useTaskStore } from '../store/taskStore';
import { useCompleteSound } from '../hooks/useCompleteSound';

const priorityConfig: Record<Priority, { label: string; bg: string; text: string }> = {
  low: { label: '低', bg: 'bg-gray-100', text: 'text-gray-600' },
  medium: { label: '中', bg: 'bg-yellow-100', text: 'text-yellow-700' },
  high: { label: '高', bg: 'bg-red-100', text: 'text-red-700' },
};

const categoryConfig: Record<Category, { label: string; bg: string; text: string }> = {
  work: { label: '工作', bg: 'bg-blue-100', text: 'text-blue-700' },
  personal: { label: '个人', bg: 'bg-purple-100', text: 'text-purple-700' },
  other: { label: '其他', bg: 'bg-gray-100', text: 'text-gray-600' },
};

interface TaskItemProps {
  task: Task;
}

export function TaskItem({ task }: TaskItemProps) {
  const toggleTask = useTaskStore((state) => state.toggleTask);
  const deleteTask = useTaskStore((state) => state.deleteTask);
  const { playCompleteSound } = useCompleteSound();
  const [justCompleted, setJustCompleted] = useState(false);

  // 监听完成状态变化，触发动画和音效
  useEffect(() => {
    if (task.completed) {
      setJustCompleted(true);
      playCompleteSound();
    } else {
      setJustCompleted(false);
    }
  }, [task.completed, playCompleteSound]);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  // 完成时的动画变体
  const completeVariants = {
    idle: { scale: 1, backgroundColor: 'rgba(255, 255, 255, 1)' },
    completed: {
      scale: [1, 1.02, 1],
      backgroundColor: ['rgba(255, 255, 255, 1)', 'rgba(34, 197, 94, 0.1)', 'rgba(255, 255, 255, 1)'],
      transition: { duration: 0.4, times: [0, 0.5, 1] },
    },
  };

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      layout
      initial={{ opacity: 0, y: -10 }}
      animate={
        justCompleted
          ? { opacity: 1, y: 0, scale: [1, 1.02, 1] }
          : { opacity: 1, y: 0 }
      }
      exit={{ opacity: 0, y: -10, scale: 0.8 }}
      variants={completeVariants}
      custom={task.completed}
      className={`flex items-center gap-3 p-4 bg-white rounded-lg border border-gray-100 hover:border-gray-200 transition-colors group ${
        isDragging ? 'opacity-50 shadow-lg ring-2 ring-blue-400' : ''
      } ${task.completed ? 'border-green-200' : ''}`}
    >
      <button
        {...attributes}
        {...listeners}
        className="cursor-grab active:cursor-grabbing p-1 text-gray-300 hover:text-gray-500 transition-colors"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path d="M7 2a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 2zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 8zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 14zm6-8a2 2 0 1 0-.001-4.001A2 2 0 0 0 13 6zm0 2a2 2 0 1 0 .001 4.001A2 2 0 0 0 13 8zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 13 14z" />
        </svg>
      </button>
      <motion.input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleTask(task.id)}
        className="w-5 h-5 rounded border-gray-300 text-green-500 focus:ring-green-400 cursor-pointer"
        whileTap={{ scale: 0.8 }}
      />
      <motion.span
        className={`flex-1 text-gray-700 ${
          task.completed ? 'line-through text-gray-400' : ''
        }`}
        animate={
          task.completed
            ? { opacity: 0.7 }
            : { opacity: 1 }
        }
        transition={{ duration: 0.2 }}
      >
        {task.text}
      </span>
      <button
        onClick={() => deleteTask(task.id)}
        className="opacity-0 group-hover:opacity-100 px-3 py-1 text-sm text-red-500 hover:bg-red-50 rounded transition-all"
      >
        删除
      </button>
    </motion.div>
  );
}
