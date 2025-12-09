import { createContext, useState, useContext } from "react";
import { v4 as uuidv4 } from "uuid";
import { useToast } from "./ToastContext";

const initialTasks = [
  {
    id: uuidv4(),
    title: "قراءة كتاب",
    description: "الإنجاز قبل نهاية الشهر",
    isDone: false,
  },
  {
    id: uuidv4(),
    title: "إنهاء كورس ريأكت",
    description: "",
    isDone: false,
  },
  {
    id: uuidv4(),
    title: "فهم تفاصيل الasyn  و ال await في ال javascript",
    description: "",
    isDone: false,
  },
];
export const TasksContext = createContext();

export default function TasksProvider({ children }) {
  const [tasks, setTasks] = useState(initialTasks);
  const { setShowHideToast } = useToast();
  function handleChecked(id) {
    const updatedTasks = tasks.map((task) => {
      if (task.id === id) {
        return { ...task, isDone: !task.isDone };
      } else {
        return task;
      }
    });
    setTasks(updatedTasks);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
    setShowHideToast("تم تغيير حالة المهمة بنجاح");
  }

  function handleDeleted(id) {
    const tasksAfterDeletion = tasks.filter((task) => task.id !== id);
    setTasks(tasksAfterDeletion);
    localStorage.setItem("tasks", JSON.stringify(tasksAfterDeletion));
    setShowHideToast("تم حذف المهمة بنجاح");
  }

  return (
    <TasksContext.Provider
      value={{ tasks, setTasks, handleChecked, handleDeleted }}
    >
      {children}
    </TasksContext.Provider>
  );
}
