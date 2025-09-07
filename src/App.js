import "./App.css";
import ToDoList from "./components/Todos";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { BrowserRouter } from "react-router-dom";
// uuid
// contexts
import { TodosProvider } from "./Contexts/todosContext";

import { ToastProvider } from "./Contexts/toastContext";
const theme = createTheme({
  typography: { fontFamily: "alex3" },
  palette: {
    primary: {
      main: "#2196f3",
      contrastText: "#fff"
    },
    secondry: {
      main: "#ff5722"
    }
  }
});

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider theme={theme}>
        <TodosProvider>
          <div className="App">
            <ToastProvider>
              <ToDoList />
            </ToastProvider>
          </div>
        </TodosProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
