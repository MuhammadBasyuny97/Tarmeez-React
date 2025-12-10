import { v4 as uuidv4 } from "uuid";

export function todolistReducer(currentTodosState, action) {
  const { type, payload } = action;
  const { id, titleInput, descriptionInput } = payload ?? {};

  switch (type) {
    case "ADD_TASK": {
      const newTasks = [
        ...currentTodosState,
        { id: uuidv4(), title: titleInput, description: "", isDone: false },
      ];

      localStorage.setItem("tasks", JSON.stringify(newTasks));

      return newTasks;
    }
    case "EDIT_TASK": {
      let updatedTask = currentTodosState.find((task) => task.id === id);
      updatedTask = {
        ...updatedTask,
        title: titleInput,
        description: descriptionInput,
      };
      const tasksAfterUpdate = currentTodosState.map((task) =>
        task.id === id ? updatedTask : task
      );

      localStorage.setItem("tasks", JSON.stringify(tasksAfterUpdate));
      return tasksAfterUpdate;
    }

    case "UPDATE_TASK_STATUS": {
      const updatedTasks = currentTodosState.map((task) => {
        if (task.id === id) {
          return { ...task, isDone: !task.isDone };
        } else {
          return task;
        }
      });
      localStorage.setItem("tasks", JSON.stringify(updatedTasks));
      return updatedTasks;
    }

    case "DELETE_TASK": {
      const tasksAfterDeletion = currentTodosState.filter(
        (task) => task.id !== id
      );

      localStorage.setItem("tasks", JSON.stringify(tasksAfterDeletion));

      return tasksAfterDeletion;
    }
    case "GET_TASKS": {
      let storageTasks = JSON.parse(localStorage.getItem("tasks")) ?? [];
      return storageTasks;
    }
    default:
      throw new Error("Unknown action type", type);
  }
}
