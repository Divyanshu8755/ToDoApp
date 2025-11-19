import { useTasks } from "../context/TaskContext";
import { getWeekRange } from "../utils/dateUtils";
import WeekCard from "../components/WeekCard";
import AddButton from "../components/AddButton";
import { FiSearch } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const { tasks } = useTasks();
  const weekMap = {};
  const navigate = useNavigate();

  tasks.forEach((task) => {
    const range = getWeekRange(task.date);

    const label = range.label;
    const startDate = new Date(range.start); 

    if (!weekMap[label]) {
      weekMap[label] = {
        label: label,
        startDate: startDate,
        tasks: [],
      };
    }

    weekMap[label].tasks.push(task);
  });

  const weekList = Object.values(weekMap);

  weekList.sort((a, b) => b.startDate - a.startDate);

  return (
    <div className="pb-20 px-4 text-black min-h-screen bg-[#F9F9F9]">
      <div className="flex justify-between items-center mt-6 mb-4">
        <h1 className="text-xl font-bold">This Week</h1>
        <FiSearch
          className="text-2xl text-black"
          onClick={() => navigate("/search")}
        />
      </div>

      {weekList.length === 0 && (
        <p className="text-gray-400 mt-4">No tasks added yet.</p>
      )}

      {weekList.map((week) => (
        <WeekCard
          key={week.label}
          weekLabel={week.label}
          openCount={week.tasks.filter((t) => !t.completed).length}
          completedCount={week.tasks.filter((t) => t.completed).length}
          tasks={week.tasks}
        />
      ))}
      <AddButton />
    </div>
  );
}
