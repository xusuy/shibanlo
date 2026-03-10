import { useState, useEffect } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { motion } from 'framer-motion';
import type { Task } from '../types';
import { useTaskStore } from '../store/taskStore';
import { useCompleteSound } from '../hooks/useCompleteSound';

interface TaskItemProps {
  task: Task;
}

const priorityConfig: Record<string, { label: string; bg: string; text: string }> = {
  low: { label: '低', bg: 'bg-green-100', text: 'text-green-600' },
  medium: { label: '中', bg: 'bg-yellow-100', text: 'text-yellow-600' },
  high: { label: '高', bg: 'bg-red-100', text: 'text-red-600' },
};

const categoryConfig: Record<string, { label: string; emoji: string }> = {
  work: { label: '工作', emoji: '💼' },
  personal: { label: '个人', emoji: '🏠' },
  other: { label: '其他', emoji: '📌' },
};

export function TaskItem({ task }: TaskItemProps) {
  const toggleTask = useTaskStore((state) => state.toggleTask);
  const deleteTask = useTaskStore((state) => state.deleteTask);
  const { playCompleteSound } = useCompleteSound();
  const [justCompleted, setJustCompleted] = useState(false);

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

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      whileHover={{ scale: 1.01 }}
      className={`flex items-center gap-3 p-4 backdrop-blur-md bg-white/40 rounded-xl border border-white/30 hover:border-white/50 transition-all group ${
        isDragging ? 'opacity-80 shadow-2xl ring-2 ring-pink-400 scale-105' : 'shadow-lg'
      } ${task.completed ? 'bg-green-50/50 border-green-200/30' : ''}`}
    >
      {/* 拖拽手柄 */}
      <button
        {...attributes}
        {...listeners}
        className="cursor-grab active:cursor-grabbing p-2 text-white/40 hover:text-white/70 transition-colors"
      >
        <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
          <path d="M7 2a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 2zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 8zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 14zm6-8a2 2 0 1 0-.001-4.001A2 2 0 0 0 13 6zm0 2a2 2 0 1 0 .001 4.001A2 2 0 0 0 13 8zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 13 14z" />
        </svg>
      </button>
      
      {/* 复选框 */}
      <motion.input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleTask(task.id)}
        className="w-6 h-6 rounded-xl border-2 border-white/50 text-green-500 focus:ring-pink-400 cursor-pointer bg-white/20"
        whileTap={{ scale: 0.8 }}
      />
      
      {/* 任务内容 */}
      <motion.span
        className={`flex-1 text-white font-medium ${
          task.completed ? 'line-through text-white/50' : ''
        }`}
      >
        {task.text}
      </motion.span>
      
      {/* 优先级标签 */}
      {task.priority && (
        <span className={`px-3 py-1 rounded-full text-xs font-bold ${priorityConfig[task.priority]?.bg} ${priorityConfig[task.priority]?.text}`}>
          {priorityConfig[task.priority]?.label}
        </span>
      )}
      
      {/* 分类标签 */}
      {task.category && (
        <span className="text-lg" title={categoryConfig[task.category]?.label}>
          {categoryConfig[task.category]?.emoji}
        </span>
      )}
      
      {/* 删除按钮 */}
      <motion.button
        onClick={() => deleteTask(task.id)}
        className="opacity-0 group-hover:opacity-100 px-4 py-2 text-sm font-bold text-red-400 hover:text-white hover:bg-red-500 rounded-full transition-all"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        🗑️
      </motion.button>
    </motion.div>
  );
}
