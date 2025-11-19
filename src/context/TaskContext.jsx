import { createContext, useContext, useState, useEffect } from "react";
import * as api from "../services/api";

const TaskContext = createContext();

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    api.getTasks().then((list) => {
      const normalized = list.map((t) => ({ ...t, id: t.id || t._id }));
      setTasks(normalized);
    });
  }, []);

  const addTask = async (task) => {
    const saved = await api.createTask(task);
    setTasks((prev) => [...prev, saved]);
  };

  const updateTask = async (task) => {
    const saved = await api.updateTask(task);
    setTasks((prev) =>
      prev.map((t) => (t.id === saved.id ? saved : t))
    );
  };

  const deleteTask = async (id) => {
    await api.deleteTask(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <TaskContext.Provider value={{ tasks, addTask, updateTask, deleteTask }}>
      {children}
    </TaskContext.Provider>
  );
}

export const useTasks = () => useContext(TaskContext);
