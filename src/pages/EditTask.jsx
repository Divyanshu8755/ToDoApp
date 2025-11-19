import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useTasks } from "../context/TaskContext";

export default function EditTask() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { tasks, updateTask } = useTasks();

  const task = tasks.find((t) => t.id == id);

  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [dateTime, setDateTime] = useState("");
  const [priority, setPriority] = useState("Low");

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDesc(task.desc);
      setDateTime(task.date);
      setPriority(task.priority);
    }
  }, [task]);

  if (!task) {
    return <p className="text-white p-5">Task Not Found</p>;
  }

  return (
    <div className="text-white p-5 min-h-screen bg-[#F9F9F9]">

      <h2 className="text-xl font-semibold mb-6 text-black">Edit Task</h2>

      <div className="mb-4">
        <label className="block text-gray-700 mb-1">Title *</label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-3 rounded-lg bg-white border border-gray-300 text-black"
        />
      </div>

      <div className="mb-4">
        <label className="block text-gray-700 mb-1">Description</label>
        <textarea
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          rows={3}
          className="w-full p-3 rounded-lg bg-white border border-gray-300 text-black"
        ></textarea>
      </div>

      <div className="mb-4">
        <label className="block text-gray-700 mb-1">Date & Time *</label>
        <input
          type="datetime-local"
          value={dateTime}
          onChange={(e) => setDateTime(e.target.value)}
          className="w-full p-3 rounded-lg bg-white border border-gray-300 text-black"
        />
      </div>

      <div className="mb-6">
        <label className="block text-gray-700 mb-2">Priority</label>

        <div className="flex gap-3">
          {["Low", "Medium", "High"].map((p) => (
            <button
              key={p}
              onClick={() => setPriority(p)}
              className={`px-4 py-2 rounded-lg border text-sm ${
                priority === p
                  ? "bg-blue-600 border-blue-600 text-white"
                  : "bg-white border-gray-300 text-black"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={() => {
          updateTask({
            id: task.id,
            title,
            desc,
            date: dateTime,
            priority,
            completed: task.completed,
          });

          navigate("/");
        }}
        className="w-full bg-blue-600 py-3 rounded-xl font-semibold text-white"
      >
        Save Changes
      </button>
    </div>
  );
}
