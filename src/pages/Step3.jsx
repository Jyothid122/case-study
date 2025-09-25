import { useForm, Controller } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import {
  TextField,
  Button,
  Box,
  Typography,
  Paper,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
} from "@mui/material";
import axios from "axios";
import { useState } from "react";

export default function Step3() {
  const { control, handleSubmit, setValue } = useForm();
  const navigate = useNavigate();

  const [openDialog, setOpenDialog] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState("");
  const [currentField, setCurrentField] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = (data) => {
    console.log("Step 3 data:", data);
    alert("Form submitted! Check console for full data.");
  };

  const goBack = () => {
    navigate("/step2");
  };

  // Call local backend instead of OpenAI directly
  const handleAIHelp = async (fieldName) => {
    setCurrentField(fieldName);
    setAiSuggestion("Generating suggestion...");
    setIsLoading(true);
    setOpenDialog(true);

    try {
      const response = await axios.post("http://localhost:5000/api/generate", {
        prompt: `Help me write about my ${fieldName.replace(/([A-Z])/g, " $1")}.`,
      });

      setAiSuggestion(response.data.suggestion);
    } catch (error) {
      console.error(error.response?.data || error.message);
      setAiSuggestion("Failed to generate suggestion. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAccept = () => {
    setValue(currentField, aiSuggestion);
    setOpenDialog(false);
  };

  const handleDiscard = () => {
    setOpenDialog(false);
  };

  return (
    <Box
      sx={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        bgcolor: "#f0f2f5",
        p: 2,
      }}
    >
      <Paper
        elevation={6}
        sx={{
          p: 4,
          width: "100%",
          maxWidth: 600,
        }}
      >
        <Typography variant="h5" gutterBottom align="center">
          Step 3 — Situation Descriptions
        </Typography>

        <Box
          component="form"
          onSubmit={handleSubmit(onSubmit)}
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 3,
          }}
        >
          {[
            { label: "Current Financial Situation", name: "financialSituation" },
            { label: "Employment Circumstances", name: "employmentCircumstances" },
            { label: "Reason for Applying", name: "reasonForApplying" },
          ].map((item) => (
            <Stack spacing={1} key={item.name}>
              <Typography>{item.label}</Typography>
              <Controller
                name={item.name}
                control={control}
                defaultValue=""
                render={({ field }) => (
                  <TextField {...field} multiline rows={4} fullWidth variant="outlined" />
                )}
              />
              <Button
                variant="outlined"
                onClick={() => handleAIHelp(item.name)}
                sx={{ alignSelf: "flex-start" }}
                disabled={isLoading && currentField === item.name}
              >
                {isLoading && currentField === item.name ? (
                  <CircularProgress size={20} sx={{ mr: 1 }} />
                ) : null}
                {isLoading && currentField === item.name ? "Generating..." : "Help Me Write"}
              </Button>
            </Stack>
          ))}

          <Box sx={{ display: "flex", justifyContent: "space-between", mt: 2 }}>
            <Button variant="outlined" onClick={goBack} sx={{ width: "45%" }}>
              Back
            </Button>
            <Button variant="contained" type="submit" sx={{ width: "45%" }}>
              Submit
            </Button>
          </Box>
        </Box>

        {/* AI Suggestion Dialog */}
        <Dialog open={openDialog} onClose={handleDiscard} fullWidth maxWidth="sm">
          <DialogTitle>AI Suggestion</DialogTitle>
          <DialogContent>
            <TextField
              value={aiSuggestion}
              onChange={(e) => setAiSuggestion(e.target.value)}
              multiline
              rows={6}
              fullWidth
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={handleDiscard}>Discard</Button>
            <Button onClick={handleAccept} variant="contained">
              Accept
            </Button>
          </DialogActions>
        </Dialog>
      </Paper>
    </Box>
  );
}
