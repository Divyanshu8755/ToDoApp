import { FiPlus } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

export default function AddButton() {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate("/create")}
      className="fixed bottom-6 right-6 w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-xl text-3xl"
    >
      <FiPlus />
    </button>
  );
}
