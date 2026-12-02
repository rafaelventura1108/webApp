import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const TasksContext = createContext(null);
const STORAGE_KEY = 'foco-tasks';

const toLocalDate = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const today = () => toLocalDate(new Date());
const tomorrow = () => {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return toLocalDate(date);
};

const starterTasks = () => [
  {
    id: 'welcome-1',
    title: 'Revisar proposta do cliente',
    description: 'Dar uma última olhada nos detalhes',
    category: 'Trabalho',
    priority: 'alta',
    dueDate: today(),
    completed: false,
  },
  {
    id: 'welcome-2',
    title: 'Fazer uma caminhada',
    description: 'Um tempo para cuidar de mim',
    category: 'Saúde',
    priority: 'media',
    dueDate: today(),
    completed: false,
  },
  {
    id: 'welcome-3',
    title: 'Organizar referências',
    description: '',
    category: 'Pessoal',
    priority: 'baixa',
    dueDate: tomorrow(),
    completed: true,
  },
];

function readTasks() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return starterTasks();

  try {
    const tasks = JSON.parse(saved);
    if (Array.isArray(tasks)) return tasks;
    throw new Error('O conteúdo salvo não é uma lista de tarefas.');
  } catch (error) {
    console.error('Não foi possível carregar as tarefas salvas.', error);
    return starterTasks();
  }
}

export function TasksProvider({ children }) {
  const [tasks, setTasks] = useState(readTasks);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
      console.error('Não foi possível salvar as tarefas neste dispositivo.', error);
    }
  }, [tasks]);

  const addTask = useCallback((task) => {
    setTasks((current) => [{ ...task, id: crypto.randomUUID(), completed: false }, ...current]);
  }, []);

  const toggleTask = useCallback((id) => {
    setTasks((current) =>
      current.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task)),
    );
  }, []);

  const removeTask = useCallback((id) => {
    setTasks((current) => current.filter((task) => task.id !== id));
  }, []);

  const value = useMemo(
    () => ({ tasks, addTask, toggleTask, removeTask }),
    [tasks, addTask, toggleTask, removeTask],
  );

  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>;
}

export function useTasks() {
  const context = useContext(TasksContext);
  if (!context) throw new Error('useTasks precisa ser usado dentro de TasksProvider.');
  return context;
}

export const taskCategories = [
  { name: 'Trabalho', color: 'work', icon: 'briefcase' },
  { name: 'Pessoal', color: 'personal', icon: 'person' },
  { name: 'Saúde', color: 'health', icon: 'heart' },
  { name: 'Estudos', color: 'study', icon: 'book' },
];

export { today };
