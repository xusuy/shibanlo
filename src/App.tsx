import { Header } from './components/Header';
import { AddTask } from './components/AddTask';
import { TaskList } from './components/TaskList';

function App() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* 背景渐变 */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-500 via-purple-500 to-cyan-500" />
      
      {/* 装饰性圆形 */}
      <div className="absolute top-20 -left-20 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 -right-20 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
      
      {/* 内容区域 */}
      <div className="relative z-10">
        <Header />
        <main className="max-w-2xl mx-auto px-6 py-8">
          <AddTask />
          <TaskList />
        </main>
      </div>
    </div>
  );
}

export default App;
