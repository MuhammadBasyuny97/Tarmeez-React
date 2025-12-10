import "./App.css";
import ToDoList from "./ToDoList";
import TodosProvider from "./contexts/TodosContext";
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
        <TodosProvider>
          <div className="App flex">
            <ToDoList />

            {/*<TaskEdit showEditModal={false} />*/}
          </div>
        </TodosProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
