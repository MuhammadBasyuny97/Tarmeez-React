import "./App.css";
import { useContext, useEffect, useState, useMemo } from "react";
import { TasksContext } from "./contexts/TasksContext";
import { useToast } from "./contexts/ToastContext";
/* Import Components and MUI elements */
import ButtonGroups from "./components/ButtonGroup";
import ToDoItem from "./components/ToDoItem";
import AddTaskComponent from "./components/AddTaskComponent";
import DeleteDialog from "./modals/DeleteDialog";
import EditDialog from "./modals/EditDialog";

/* Import Packages */
import { v4 as uuidv4 } from "uuid";

function ToDoList() {
  const { tasks, setTasks } = useContext(TasksContext);
  const { setShowHideToast } = useToast();
  const [inputValue, setInputValue] = useState("");
  const [taskStatus, setTaskStatus] = useState("all");
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [taskDialog, setTaskDialog] = useState({});

  let renderedTasks = tasks;

  const completedTasks = useMemo(() => {
    return tasks.filter((task) => task.isDone === false);
  }, [tasks]);
  const notCompletedTasks = useMemo(() => {
    return tasks.filter((task) => task.isDone === true);
  }, [tasks]);
  if (taskStatus === "unchecked") {
    renderedTasks = completedTasks;
  } else if (taskStatus === "checked") {
    renderedTasks = notCompletedTasks;
  }

  //Hooks
  useEffect(() => {
    let allTasks = localStorage.getItem("tasks");
    if (allTasks) {
      setTasks(JSON.parse(allTasks));
    }
  }, [setTasks]);

  //Event Handlers
  function inputChangeHandler(e) {
    setInputValue(e.target.value);
  }

  function handleAddTask() {
    const newTasks = [
      ...tasks,
      { id: uuidv4(), title: inputValue, description: "", isDone: false },
    ];
    setTasks(newTasks);
    localStorage.setItem("tasks", JSON.stringify(newTasks));
    setInputValue("");
    setShowHideToast("تم إضافة المهمة بنجاح");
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
