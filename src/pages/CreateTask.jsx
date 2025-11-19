import { useState } from "react";
import { useTasks } from "../context/TaskContext";
import { useNavigate } from "react-router-dom";

export default function CreateTask() {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [dateTime, setDateTime] = useState("");
  const [priority, setPriority] = useState("Low");
  const { addTask } = useTasks();
  const navigate = useNavigate();
  
  return (
    <div className="text-white p-5 min-h-screen bg-black">
      
      <h2 className="text-xl font-semibold mb-6">Add New Task</h2>

      <div className="mb-4">
        <label className="block text-gray-300 mb-1">Title *</label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-3 rounded-lg bg-gray-900 border border-gray-700 text-white"
          placeholder="Task name"
        />
      </div>

      <div className="mb-4">
        <label className="block text-gray-300 mb-1">Description</label>
        <textarea
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          rows={3}
          className="w-full p-3 rounded-lg bg-gray-900 border border-gray-700 text-white"
          placeholder="Optional details"
        ></textarea>
      </div>

      <div className="mb-4">
        <label className="block text-gray-300 mb-1">Date & Time *</label>
        <input
          type="datetime-local"
          value={dateTime}
          onChange={(e) => setDateTime(e.target.value)}
          className="w-full p-3 rounded-lg bg-gray-900 border border-gray-700 text-white"
        />
      </div>

      <div className="mb-6">
        <label className="block text-gray-300 mb-2">Priority</label>

        <div className="flex gap-3">
          {["Low", "Medium", "High"].map((p) => (
            <button
              key={p}
              onClick={() => setPriority(p)}
              className={`px-4 py-2 rounded-lg border text-sm ${
                priority === p
                  ? "bg-blue-600 border-blue-600"
                  : "bg-gray-900 border-gray-700"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <button
  onClick={() => {
    if (!title || !dateTime) return alert("Title and Date-Time required");

    const newTask = {
      id: Date.now(),
      title,
      desc,
      date: dateTime,
      priority,
      completed: false,
    };
    console.log("Saving task:", newTask);

    addTask(newTask);
    navigate("/"); 
  }}
  className="w-full bg-blue-600 py-3 rounded-xl font-semibold text-white"
>
  Save Task
</button>

    </div>
  );
}
