import React from "react";
import { FiCircle, FiCheckCircle, FiTrash2 } from "react-icons/fi";
import { useTasks } from "../context/TaskContext";
import { useNavigate } from "react-router-dom";

export default function TaskItem({ id, title, desc = "", date, priority = "Low", completed = false }) {
  const { updateTask, deleteTask } = useTasks();
  const navigate = useNavigate();

  const priorityColor = {
    Low: "bg-green-500",
    Medium: "bg-yellow-400",
    High: "bg-red-500",
  }[priority] || "bg-green-500";

  const toggleCompleted = (e) => {
    e.stopPropagation();
    updateTask({ id, title, desc, date, priority, completed: !completed });
  };

  return (
    <div
      className="bg-gray-900 px-4 py-3 rounded-xl flex items-center justify-between border border-gray-800"
      onClick={() => navigate(`/edit/${id}`)}
      role="button"
    >
      <div className="flex items-center gap-3">
        <button onClick={toggleCompleted} className="p-0.5">
          {completed ? (
            <FiCheckCircle className="text-green-400 text-xl" />
          ) : (
            <FiCircle className="text-gray-500 text-xl" />
          )}
        </button>

        <div>
          <p className={`font-medium ${completed ? "line-through text-gray-500" : "text-white"}`}>
            {title}
          </p>
          <p className="text-xs text-gray-400">{date}</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className={`w-3 h-3 rounded-full ${priorityColor}`}></div>
        <button
          onClick={(e) => { e.stopPropagation(); deleteTask(id); }}
          className="text-red-400 p-1"
          aria-label="Delete task"
        >
          <FiTrash2 />
        </button>
      </div>
    </div>
  );
}
