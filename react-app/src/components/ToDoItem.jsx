import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import CheckOutlinedIcon from "@mui/icons-material/CheckOutlined";

//Hooks
import { useContext, useState } from "react";
import { TasksContext } from "../contexts/TasksContext";

//Components
import DeleteDialog from "../modals/DeleteDialog";
import EditDialog from "../modals/EditDialog";
export default function ToDoItem(props) {
  const { task } = props;
  const { id, title, description: details } = task;
  const { tasks, setTasks, handleChecked, handleDeleted } =
    useContext(TasksContext);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  //Event Handlers
  function handleDeleteClick() {
    setShowDeleteDialog(true);
  }

  function handleEditClick() {
    setShowEditModal(true);
  }
  return (
    <>
      <DeleteDialog
        showDeleteDialog={showDeleteDialog}
        setShowDeleteDialog={setShowDeleteDialog}
        id={id}
      />
      <EditDialog
        showEditModal={showEditModal}
        setShowEditModal={setShowEditModal}
        task={task}
      />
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
            onClick={() => handleChecked(id)}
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
