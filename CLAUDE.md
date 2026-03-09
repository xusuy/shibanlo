# 办事咯 (shibanlo)

高颜值、高反馈、强动效的 Todo 应用。

## 技术栈

- React 18 + TypeScript
- Vite
- Zustand (状态管理)
- Framer Motion (动画)
- @dnd-kit/core + @dnd-kit/sortable (拖拽)
- Tailwind CSS (样式)
- use-sound (音效)

## 目录结构

```
src/
├── components/     # 组件
│   ├── TaskItem.tsx
│   ├── TaskList.tsx
│   ├── AddTask.tsx
│   └── Header.tsx
├── store/          # 状态管理
│   └── taskStore.ts
├── hooks/          # 自定义 Hooks
├── types/          # TypeScript 类型
└── App.tsx         # 主应用
```

## 开发命令

- `npm run dev` - 启动开发服务器
- `npm run build` - 构建生产版本
- `npm run preview` - 预览生产版本

## 代码规范

- 使用 TypeScript strict 模式
- 组件使用函数式组件 + Hooks
- 样式使用 Tailwind CSS
- 动画使用 Framer Motion
