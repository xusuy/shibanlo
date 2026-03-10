import { useState } from 'react';
import type { KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import { useTaskStore } from '../store/taskStore';
import type { Category, Priority } from '../types';

const categories: { value: Category; label: string; emoji: string }[] = [
  { value: 'work', label: '工作', emoji: '💼' },
  { value: 'personal', label: '个人', emoji: '🏠' },
  { value: 'other', label: '其他', emoji: '📌' },
];

const priorities: { value: Priority; label: string; color: string; bg: string }[] = [
  { value: 'low', label: '低', color: 'text-green-600', bg: 'bg-green-100' },
  { value: 'medium', label: '中', color: 'text-yellow-600', bg: 'bg-yellow-100' },
  { value: 'high', label: '高', color: 'text-red-600', bg: 'bg-red-100' },
];

export function AddTask() {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState<Priority | undefined>();
  const [category, setCategory] = useState<Category | undefined>();
  const addTask = useTaskStore((state) => state.addTask);

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && text.trim()) {
      addTask(text.trim(), priority, category);
      setText('');
      setPriority(undefined);
      setCategory(undefined);
    }
  };

  const handleSubmit = () => {
    if (text.trim()) {
      addTask(text.trim(), priority, category);
      setText('');
      setPriority(undefined);
      setCategory(undefined);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-6"
    >
      <div className="backdrop-blur-md bg-white/30 rounded-2xl p-4 shadow-xl border border-white/20">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="添加新任务... 按回车提交"
          className="w-full px-5 py-4 rounded-xl bg-white/80 backdrop-blur-sm border-0 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all text-lg shadow-inner"
        />
        <div className="flex gap-3 mt-3 flex-wrap items-center">
          {/* 优先级 */}
          <div className="flex gap-1">
            {priorities.map((p) => (
              <motion.button
                key={p.value}
                onClick={() => setPriority(priority === p.value ? undefined : p.value)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  priority === p.value
                    ? p.bg + ' ' + p.color + ' ring-2 ring-pink-400 ring-offset-2'
                    : 'bg-white/50 text-white/80 hover:bg-white/70 hover:text-white'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {p.label}
              </motion.button>
            ))}
          </div>
          
          <div className="w-px h-8 bg-white/30" />
          
          {/* 分类 */}
          <select
            value={category || ''}
            onChange={(e) => setCategory(e.target.value as Category || undefined)}
            className="px-4 py-2 rounded-full text-sm bg-white/50 text-white border-0 focus:outline-none focus:ring-2 focus:ring-pink-400 cursor-pointer appearance-none"
          >
            <option value="" className="text-gray-800">📁 分类</option>
            {categories.map((c) => (
              <option key={c.value} value={c.value} className="text-gray-800">
                {c.emoji} {c.label}
              </option>
            ))}
          </select>
          
          {/* 添加按钮 */}
          {(priority || category) && (
            <motion.button
              onClick={handleSubmit}
              className="ml-auto px-6 py-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full text-sm font-bold shadow-lg"
              whileHover={{ scale: 1.05, boxShadow: '0 10px 20px rgba(236, 72, 153, 0.4)' }}
              whileTap={{ scale: 0.95 }}
            >
              ➕ 添加
            </motion.button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
