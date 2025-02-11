import { createTheme } from "@mui/material/styles";

// Create a theme instance.
const theme = createTheme({
  palette: {
    primary: {
      main: "#1C2434",
    },
    secondary: {
      main: "#9D9D9D",
    },
    error: {
      main: "#DC3545",
    },
  },
});

export default theme;
