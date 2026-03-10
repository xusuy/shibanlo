import { Header } from './components/Header';
import { AddTask } from './components/AddTask';
import { TaskList } from './components/TaskList';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-700 transition-colors duration-300">
      <Header />
      <main className="max-w-2xl mx-auto px-6 py-8">
        <AddTask />
        <TaskList />
      </main>
    </div>
  );
}

export default App;
