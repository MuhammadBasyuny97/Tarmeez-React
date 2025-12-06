import "./App.css";
import { useContext, useEffect, useState } from "react";
import { TasksContext } from "./contexts/TasksContext";
/* Import Components and MUI elements */
import ButtonGroups from "./components/ButtonGroup";
import ToDoItem from "./components/ToDoItem";
import AddTaskComponent from "./components/AddTaskComponent";

/* Import Packages */
import { v4 as uuidv4 } from "uuid";

function ToDoList() {
  const [showEditModal, setShowEditModal] = useState(false);
  const { tasks, setTasks } = useContext(TasksContext);
  const [inputValue, setInputValue] = useState("");
  const [taskStatus, setTaskStatus] = useState("all");

  let tasksItems = tasks;

  if (taskStatus === "unchecked") {
    tasksItems = tasks.filter((task) => task.isDone === false);
  } else if (taskStatus === "checked") {
    tasksItems = tasks.filter((task) => task.isDone === true);
  }

  let tasksList = tasksItems.map((task) => {
    return <ToDoItem key={task.id} task={task} taskStatus={taskStatus} />;
  });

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
  }
  useEffect(() => {
    let allTasks = localStorage.getItem("tasks");
    if (allTasks) {
      setTasks(JSON.parse(allTasks));
    }
  }, []);
  return (
    <>
      <div className="container">
        <div className="heading">
          <h1 className="header">مهامي</h1>
          <hr className="hr" />
        </div>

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
