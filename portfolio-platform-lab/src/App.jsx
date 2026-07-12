import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import AddProjectForm from "./components/AddProjectForm";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import {
  AppBar,
  Container,
  CssBaseline,
  Typography,
  useMediaQuery,
} from "@mui/material";
import ProjectList from "./components/ProjectList";

function App() {
  const systemDarkMode = useMediaQuery("(prefers-color-scheme: dark)");
  const theme = createTheme({
    colorSchemes: {
      dark: systemDarkMode,
      light: !systemDarkMode,
    },
  });

  return (
    <div data-testid="app-root">
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <AppBar position="static" className="margin-bottom">
          <Typography className="center-text" variant="h3" component={"header"}>
            Personal Project Portfolio Lab
          </Typography>
        </AppBar>
        <Container component={'div'}>
          <ProjectList />
        </Container>
      </ThemeProvider>
    </div>
  );
}

export default App;
