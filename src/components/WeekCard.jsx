import TaskItem from "./TaskItem";
import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";

const WeekCard = ({ weekLabel, openCount, completedCount, tasks }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div 
      className="bg-black text-white rounded-2xl px-5 py-4 mb-4 w-full"
    >
 
      <div 
        className="flex items-center justify-between"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div>
          <p className="font-semibold text-lg">{weekLabel}</p>
          <p className="text-sm text-gray-300">
            {openCount} Open • {completedCount} Completed
          </p>
        </div>

        <FiChevronDown
          className={`text-xl transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </div>

      {isOpen && (
        <div className="mt-3 space-y-3">
          {tasks.map((task) => (
            <TaskItem
            key={task.id}
            id={task.id}
            title={task.title}
            desc={task.desc}
            date={task.date}
            priority={task.priority}
            completed={task.completed}
          />          
            ))}

        </div>
      )}
    </div>
  );
};

export default WeekCard;
