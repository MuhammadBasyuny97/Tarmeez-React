import "./App.css";
import { useEffect, useState, useMemo } from "react";
import { useToast } from "./contexts/ToastContext";
/* Import Components and MUI elements */
import ButtonGroups from "./components/ButtonGroup";
import ToDoItem from "./components/ToDoItem";
import AddTaskComponent from "./components/AddTaskComponent";
import DeleteDialog from "./modals/DeleteDialog";
import EditDialog from "./modals/EditDialog";
import { useTodos } from "./contexts/TodosContext";

/* Import Packages */

function ToDoList() {
  const { todos, todosDispatch } = useTodos();
  const { setShowHideToast } = useToast();
  const [inputValue, setInputValue] = useState("");
  const [taskStatus, setTaskStatus] = useState("all");
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [taskDialog, setTaskDialog] = useState({});

  let renderedTasks = todos;

  const completedTasks = useMemo(() => {
    return todos.filter((task) => task.isDone === false);
  }, [todos]);
  const notCompletedTasks = useMemo(() => {
    return todos.filter((task) => task.isDone === true);
  }, [todos]);
  if (taskStatus === "unchecked") {
    renderedTasks = completedTasks;
  } else if (taskStatus === "checked") {
    renderedTasks = notCompletedTasks;
  }

  //Hooks
  useEffect(() => {
    todosDispatch({
      type: "GET_TASKS",
    });
  }, []);

  //Event Handlers
  function inputChangeHandler(e) {
    setInputValue(e.target.value);
  }

  function handleAddTask() {
    todosDispatch({
      type: "ADD_TASK",
      payload: { titleInput: inputValue },
    });
    setShowHideToast("تم إضافة المهمة بنجاح");
    setInputValue("");
  }

  function showDeleteDialogHandler(task) {
    setShowDeleteDialog(true);
    setTaskDialog(task);
  }

  function showEditDialogHandler(task) {
    setShowEditDialog(true);
    setTaskDialog(task);
  }

  let tasksList = renderedTasks.map((task) => {
    return (
      <ToDoItem
        key={task.id}
        task={task}
        taskStatus={taskStatus}
        showDeleteDialog={showDeleteDialogHandler}
        showEditDialog={showEditDialogHandler}
      />
    );
  });
  return (
    <>
      <DeleteDialog
        showDeleteDialog={showDeleteDialog}
        setShowDeleteDialog={setShowDeleteDialog}
        task={taskDialog}
        todosDispatch={todosDispatch}
      />

      <div className="container">
        <div className="heading">
          <h1 className="header">مهامي</h1>
          <hr className="hr" />
        </div>
        <EditDialog
          showEditDialog={showEditDialog}
          setShowEditDialog={setShowEditDialog}
          task={taskDialog}
          todosDispatch={todosDispatch}
        />
        <ButtonGroups taskStatus={taskStatus} setTaskStatus={setTaskStatus} />

        <div
          style={{
            marginRight: "5px",
            maxHeight: "80vh",
            overflowY: "scroll",
          }}
        >
          {tasksList}
        </div>

        <AddTaskComponent
          handleAddTask={handleAddTask}
          inputValue={inputValue}
          inputChangeHandler={inputChangeHandler}
        />
      </div>
    </>
  );
}

export default ToDoList;
