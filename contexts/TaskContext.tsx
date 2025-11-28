"use client";

import { createContext, useContext, useEffect, useState } from "react";

export type TaskStatus = "Pending" | "In Progress" | "Completed";

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  dueDate: Date;
  createdAt: Date;
}

interface TaskContextType {
  tasks: Task[];
  addTask: (task: Omit<Task, "id" | "createdAt">) => void;
  updateTask: (id: string, task: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  filterByStatus: (status: TaskStatus | "All") => Task[];
  sortByDueDate: (ascending: boolean) => Task[];
  getTaskStats: () => {
    pending: number;
    inProgress: number;
    completed: number;
  };
}

const TaskContext = createContext<TaskContextType | null>(null);
const STORAGE_KEY = "taskManagerTasks";


export const TaskProvider = ({ children }: { children: React.ReactNode }) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setTasks(
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          parsed.map((task: any) => ({
            ...task,
            dueDate: new Date(task.dueDate),
            createdAt: new Date(task.createdAt),
          }))
        );
      }
    } catch {
      setTasks([]);
    } finally {
      setHydrated(true);
    }
  }, []);


  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks, hydrated]);


  const addTask = (task: Omit<Task, "id" | "createdAt">) => {
    setTasks((prev) => [
      ...prev,
      {
        ...task,
        id:
          typeof crypto !== "undefined" && crypto.randomUUID
            ? crypto.randomUUID()
            : Math.random().toString(36).slice(2),
        createdAt: new Date(),
      },
    ]);
  };

  const updateTask = (id: string, updates: Partial<Task>) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, ...updates } : task))
    );
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const filterByStatus = (status: TaskStatus | "All") => {
    if (status === "All") return tasks;
    return tasks.filter((task) => task.status === status);
  };

  const sortByDueDate = (ascending: boolean) => {
    return [...tasks].sort((a, b) =>
      ascending
        ? new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
        : new Date(b.dueDate).getTime() - new Date(a.dueDate).getTime()
    );
  };

  const getTaskStats = () => ({
    pending: tasks.filter((t) => t.status === "Pending").length,
    inProgress: tasks.filter((t) => t.status === "In Progress").length,
    completed: tasks.filter((t) => t.status === "Completed").length,
  });

 
  if (!hydrated) {
    return null;
  }

  return (
    <TaskContext.Provider
      value={{
        tasks,
        addTask,
        updateTask,
        deleteTask,
        filterByStatus,
        sortByDueDate,
        getTaskStats,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};


export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error("useTasks must be used within TaskProvider");
  }
  return context;
};
