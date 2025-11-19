import { useState } from "react";
import { useTasks } from "../context/TaskContext";
import TaskItem from "../components/TaskItem";

export default function Search() {
  const { tasks } = useTasks();
  const [query, setQuery] = useState("");

  const results = tasks.filter((task) =>
    task.title.toLowerCase().includes(query.toLowerCase()) ||
    task.desc.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#F9F9F9] p-5">

      <input
        type="text"
        placeholder="Search tasks..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full p-3 rounded-xl bg-white border border-gray-300 text-black"
      />

      <h2 className="text-lg font-semibold mt-5 mb-3 text-black">
        Results ({results.length})
      </h2>

      <div className="space-y-3">
        {results.map((task) => (
          <TaskItem
            key={task.id}
            id={task.id}
            title={task.title}
            date={task.date}
            priority={task.priority}
            completed={task.completed}
          />
        ))}

        {results.length === 0 && query.length > 0 && (
          <p classnName="text-gray-500 mt-4">No matching tasks found.</p>
        )}
      </div>
    </div>
  );
}
