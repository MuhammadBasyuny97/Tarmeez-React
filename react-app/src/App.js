import "./App.css";

//MUI Components
import { createTheme, ThemeProvider } from "@mui/material";

//Components
import Card from "./components/Card.jsx";

function App() {
  const theme = createTheme({
    palette: {
      primary: {
        main: "#1976d2",
      },
    },
    typography: {
      fontFamily: ["IBM"],
    },
  });
  return (
    <ThemeProvider theme={theme}>
      <div className="App">
        <Card />
      </div>
    </ThemeProvider>
  );
}

export default App;
