import axios from "axios";

const USE_API = import.meta.env.VITE_USE_API === "true";
const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

const LS_KEY = "tasks_local";

// ---------------- LOCAL STORAGE ----------------

function lsLoad() {
  const raw = localStorage.getItem(LS_KEY);
  return raw ? JSON.parse(raw) : [];
}

function lsSave(list) {
  localStorage.setItem(LS_KEY, JSON.stringify(list));
}

// ---------------- API HELPERS ----------------

export async function getTasks() {
  if (!USE_API) return lsLoad();

  const res = await axios.get(`${API_BASE}/tasks`);
  return res.data.map((t) => ({ ...t, id: t._id }));
}

export async function createTask(task) {
  if (!USE_API) {
    const saved = { ...task, id: Date.now().toString() };
    const list = lsLoad();
    lsSave([...list, saved]);
    return saved;
  }

  const res = await axios.post(`${API_BASE}/tasks`, task);
  return { ...res.data, id: res.data._id };
}

export async function updateTask(task) {
  if (!USE_API) {
    const list = lsLoad().map((t) => (t.id === task.id ? task : t));
    lsSave(list);
    return task;
  }

  const id = task.id || task._id;

  const res = await axios.put(`${API_BASE}/tasks/${id}`, task);
  return { ...res.data, id: res.data._id };
}

export async function deleteTask(id) {
  if (!USE_API) {
    const list = lsLoad().filter((t) => t.id !== id);
    lsSave(list);
    return { success: true };
  }

  await axios.delete(`${API_BASE}/tasks/${id}`);
  return { success: true };
}

export async function searchTasks(query) {
  if (!USE_API) {
    const q = query.toLowerCase();
    return lsLoad().filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.desc.toLowerCase().includes(q)
    );
  }

  const res = await axios.get(`${API_BASE}/tasks?q=${query}`);
  return res.data.map((t) => ({ ...t, id: t._id }));
}
