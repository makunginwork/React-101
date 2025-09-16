import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import TodoApp from './Todolist.tsx';
import GradeList from './GradeList.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    <TodoApp />
    <GradeList />
  </StrictMode>,
);