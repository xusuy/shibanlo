import { useState, KeyboardEvent } from 'react';
import { useTaskStore } from '../store/taskStore';

export function AddTask() {
  const [text, setText] = useState('');
  const addTask = useTaskStore((state) => state.addTask);

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && text.trim()) {
      addTask(text.trim());
      setText('');
    }
  };

  return (
    <div className="mb-4">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="添加新任务..."
        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-blue-400 focus:outline-none transition-colors text-gray-700 placeholder-gray-400"
      />
    </div>
  );
}
