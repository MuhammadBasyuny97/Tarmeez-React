import "./App.css";
import ToDoList from "./ToDoList";
import TasksProvider from "./contexts/TasksContext";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import ToastProvider from "./contexts/ToastContext";

const theme = createTheme({
  typography: {
    fontFamily: ["Alex"],
  },
  palette: {
    primary: {
      main: "#1976d2",
    },
    secondary: {
      main: "#19d232ff",
    },
  },
});

function App() {
  // const [tasks, setTasks] = useState(initialTasks);

  return (
    <ThemeProvider theme={theme}>
      <ToastProvider>
        <TasksProvider>
          <div className="App flex">
            <ToDoList />

            {/*<TaskEdit showEditModal={false} />*/}
          </div>
        </TasksProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
