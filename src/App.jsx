import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Step1 from "./pages/Step1";
import Step2 from "./pages/Step2";
import Step3 from "./pages/Step3";
import { Box, Typography } from "@mui/material";

function App() {
  return (
    <Router>
      <Box sx={{ textAlign: "center", mt: 2 }}>
        <Typography variant="h4" component="h1">
          Social Support Application
        </Typography>
      </Box>

      <Routes>
        <Route path="/" element={<Navigate to="/step1" />} />
        <Route path="/step1" element={<Step1 />} />
        <Route path="/step2" element={<Step2 />} />
        <Route path="/step3" element={<Step3 />} />
      </Routes>
    </Router>
  );
}

export default App;
