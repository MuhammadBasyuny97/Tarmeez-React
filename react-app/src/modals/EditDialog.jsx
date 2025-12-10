import { useState } from "react";
import { useToast } from "../contexts/ToastContext";

export default function EditDialog({
  showEditDialog,
  setShowEditDialog,
  task,
  todosDispatch,
}) {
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
    todosDispatch({
      type: "EDIT_TASK",
      payload: {
        id,
        titleInput: taskInput.title,
        descriptionInput: taskInput.description,
      },
    });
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
