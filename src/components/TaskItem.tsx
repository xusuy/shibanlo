import { Task } from '../types';
import { useTaskStore } from '../store/taskStore';

interface TaskItemProps {
  task: Task;
}

export function TaskItem({ task }: TaskItemProps) {
  const toggleTask = useTaskStore((state) => state.toggleTask);
  const deleteTask = useTaskStore((state) => state.deleteTask);

  return (
    <div className="flex items-center gap-3 p-4 bg-white rounded-lg border border-gray-100 hover:border-gray-200 transition-colors group">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleTask(task.id)}
        className="w-5 h-5 rounded border-gray-300 text-blue-500 focus:ring-blue-400 cursor-pointer"
      />
      <span
        className={`flex-1 text-gray-700 ${
          task.completed ? 'line-through text-gray-400' : ''
        }`}
      >
        {task.text}
      </span>
      <button
        onClick={() => deleteTask(task.id)}
        className="opacity-0 group-hover:opacity-100 px-3 py-1 text-sm text-red-500 hover:bg-red-50 rounded transition-all"
      >
        删除
      </button>
    </div>
  );
}
