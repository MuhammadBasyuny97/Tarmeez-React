import Stack from "@mui/material/Stack";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import CheckOutlinedIcon from "@mui/icons-material/CheckOutlined";

//Hooks
import { useToast } from "../contexts/ToastContext";
import { useTodos } from "../contexts/TodosContext";

//Components

export default function ToDoItem(props) {
  const { task, showDeleteDialog, showEditDialog } = props;
  const { id, title, description: details } = task;
  const { todosDispatch } = useTodos();
  const { setShowHideToast } = useToast();

  //Event Handlers
  function handleChecked() {
    todosDispatch({ type: "UPDATE_TASK_STATUS", payload: { id } });

    setShowHideToast("تم تغيير حالة المهمة بنجاح");
  }
  function handleDeleteClick() {
    showDeleteDialog(task);
  }

  function handleEditClick() {
    showEditDialog(task);
  }
  return (
    <>
      <div className="todo-item">
        <Stack
          spacing={1.5}
          direction={"row"}
          sx={{
            alignItems: "center",
            justifyContent: "start",
            padding: "10px",
          }}
        >
          {/* Delete Button */}
          <DeleteOutlineRoundedIcon
            id={id}
            onClick={handleDeleteClick}
            className="icon icon-delete"
          />
          {/*======== Delete Button ========== */}

          {/* Edit Button */}
          <EditOutlinedIcon
            id={id}
            className="icon icon-edit"
            onClick={handleEditClick}
          />
          {/*======== Edit Button ========== */}

          {/* Check Button */}
          <CheckOutlinedIcon
            id={id}
            onClick={handleChecked}
            className={`${
              task.isDone ? "icon-checked" : "icon-unchecked"
            } icon `}
          />
          {/*======== Check Button ========== */}
        </Stack>

        <div className="flex-column content">
          <h2
            className="title"
            style={{
              fontFamily: "Alex",
              fontWeight: "bold",
              textDecoration: task.isDone && "line-through",
            }}
          >
            {title}
          </h2>
          <p className="details"> {details} </p>
        </div>
      </div>
    </>
  );
}
