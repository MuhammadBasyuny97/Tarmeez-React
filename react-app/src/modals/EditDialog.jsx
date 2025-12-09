import { useContext, useState } from "react";
import { useToast } from "../contexts/ToastContext";
import { TasksContext } from "../contexts/TasksContext";

export default function EditDialog({
  showEditDialog,
  setShowEditDialog,
  task,
}) {
  const { tasks, setTasks } = useContext(TasksContext);
  const [taskInput, setTaskInput] = useState({
    title: task.title,
    description: task.description,
  });

  const { setShowHideToast } = useToast();

  const { id, title, description } = task;

  //Event Handlers
  function EditCloseHandler() {
    setShowEditDialog(false);
  }

  function EditConfirmHandler() {
    let updatedTask = tasks.find((task) => task.id === id);
    updatedTask = {
      ...updatedTask,
      title: taskInput.title,
      description: taskInput.description,
    };
    const tasksAfterUpdate = tasks.map((task) =>
      task.id === id ? updatedTask : task
    );
    setTasks(tasksAfterUpdate);
    localStorage.setItem("tasks", JSON.stringify(tasksAfterUpdate));
    setShowHideToast("تم تعديل المهمة بنجاح");
    setShowEditDialog(false);
  }
  return (
    showEditDialog && (
      <div className="modal-container flex-column">
        <div className="task-edit">
          <h1 style={{ textAlign: "right", padding: "10px" }}>تعديل المهمة</h1>
          <div>
            <label className="label" htmlFor="title">
              العنوان
            </label>
            <input
              id="title"
              type="text"
              className="input"
              onChange={(e) =>
                setTaskInput({ ...taskInput, title: e.target.value })
              }
              value={taskInput.title}
              placeholder={title}
            />
          </div>
          <label className="label" htmlFor="title">
            التفاصيل
          </label>
          <input
            id="title"
            type="text"
            className="input"
            onChange={(e) =>
              setTaskInput({ ...taskInput, description: e.target.value })
            }
            value={taskInput.description}
            placeholder={description}
          />
          <div className="flex edit-buttons">
            <button className="edit-button" onClick={EditConfirmHandler}>
              تعديل
            </button>
            <button className="edit-button" onClick={EditCloseHandler}>
              إلغاء
            </button>
          </div>
        </div>
      </div>
    )
  );
}
