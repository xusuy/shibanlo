import { useState } from 'react';
import type { KeyboardEvent } from 'react';
import { useTaskStore } from '../store/taskStore';
import type { Category, Priority } from '../types';

const categories: { value: Category; label: string }[] = [
  { value: 'work', label: '工作' },
  { value: 'personal', label: '个人' },
  { value: 'other', label: '其他' },
];

const priorities: { value: Priority; label: string; color: string }[] = [
  { value: 'low', label: '低', color: 'bg-gray-100 text-gray-600' },
  { value: 'medium', label: '中', color: 'bg-yellow-100 text-yellow-700' },
  { value: 'high', label: '高', color: 'bg-red-100 text-red-700' },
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
    <div className="mb-4 space-y-3">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="添加新任务..."
        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-blue-400 focus:outline-none transition-colors text-gray-700 placeholder-gray-400"
      />
      <div className="flex gap-2 flex-wrap">
        <div className="flex gap-1">
          {priorities.map((p) => (
            <button
              key={p.value}
              onClick={() => setPriority(priority === p.value ? undefined : p.value)}
              className={`px-3 py-1 rounded-full text-sm transition-all ${
                priority === p.value
                  ? p.color + ' ring-2 ring-offset-1'
                  : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
        <div className="w-px h-6 bg-gray-200" />
        <select
          value={category || ''}
          onChange={(e) => setCategory(e.target.value as Category || undefined)}
          className="px-3 py-1 rounded-full text-sm bg-gray-50 text-gray-600 border-0 focus:outline-none focus:ring-2 focus:ring-blue-400 cursor-pointer"
        >
          <option value="">选择分类</option>
          {categories.map((c) => (
            <option key={c.value} value={c.value}>
              {c.label}
            </option>
          ))}
        </select>
        {(priority || category) && (
          <button
            onClick={handleSubmit}
            className="px-4 py-1 bg-blue-500 text-white rounded-full text-sm hover:bg-blue-600 transition-colors"
          >
            添加
          </button>
        )}
      </div>
    </div>
  );
}
