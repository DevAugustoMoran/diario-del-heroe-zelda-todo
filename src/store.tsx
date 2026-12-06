import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Task, TaskType } from './types';

const KEY = 'diario-del-heroe:tareas:v1';

const SEED: Task[] = [
  { id: 'seed1', title: 'Conseguir la Espada Maestra', description: 'Atravesar el Bosque Perdido y llegar al pedestal sagrado.', type: 'trabajo', gameId: 'oot', completed: false, createdAt: 1 },
  { id: 'seed2', title: 'Aprender la Canción de Zelda', description: 'Practicar la melodía con la ocarina hasta dominarla.', type: 'casa', gameId: 'oot', completed: true, createdAt: 2 },
  { id: 'seed3', title: 'Completar los santuarios de la meseta', description: 'Superar las pruebas de los primeros santuarios para ganar orbes.', type: 'trabajo', gameId: 'botw', completed: false, createdAt: 3 },
  { id: 'seed4', title: 'Juntar 1000 rupias', description: 'Vender materiales y recolectar rupias para mejorar el equipo.', type: 'negocios', gameId: 'ww', completed: false, createdAt: 4 },
];

function load(): Task[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw) as Task[];
  } catch { /* almacenamiento no disponible */ }
  return SEED;
}

interface Ctx {
  tasks: Task[];
  addTask: (t: { title: string; description: string; type: TaskType; gameId: string }) => string;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  getTask: (id: string) => Task | undefined;
}

const TaskContext = createContext<Ctx>(null as unknown as Ctx);
export const useTasks = () => useContext(TaskContext);

export const TaskProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [tasks, setTasks] = useState<Task[]>(load);

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(tasks)); } catch { /* ignorar */ }
  }, [tasks]);

  const addTask: Ctx['addTask'] = useCallback((t) => {
    const id = `t${Date.now()}${Math.floor(Math.random() * 1000)}`;
    setTasks((prev) => [{ id, ...t, completed: false, createdAt: Date.now() }, ...prev]);
    return id;
  }, []);
  const toggleTask = useCallback((id: string) => setTasks((p) => p.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))), []);
  const deleteTask = useCallback((id: string) => setTasks((p) => p.filter((t) => t.id !== id)), []);
  const getTask = useCallback((id: string) => tasks.find((t) => t.id === id), [tasks]);

  const value = useMemo(() => ({ tasks, addTask, toggleTask, deleteTask, getTask }), [tasks, addTask, toggleTask, deleteTask, getTask]);
  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};
