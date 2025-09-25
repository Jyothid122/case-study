import { useForm, Controller } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import {
  TextField,
  Button,
  MenuItem,
  Box,
  Typography,
  Paper,
} from "@mui/material";

export default function Step2() {
  const { control, handleSubmit } = useForm();
  const navigate = useNavigate();

  const onSubmit = (data) => {
    console.log("Step 2 data:", data);
    navigate("/step3"); // go to Step 3
  };

  const goBack = () => {
    navigate("/step1");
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
          maxWidth: 500,
        }}
      >
        <Typography variant="h5" gutterBottom align="center">
          Step 2 — Family & Financial Info
        </Typography>

        <Box
          component="form"
          onSubmit={handleSubmit(onSubmit)}
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
        >
          <Controller
            name="maritalStatus"
            control={control}
            defaultValue=""
            render={({ field }) => (
              <TextField {...field} select label="Marital Status" fullWidth>
                <MenuItem value="">Select</MenuItem>
                <MenuItem value="single">Single</MenuItem>
                <MenuItem value="married">Married</MenuItem>
                <MenuItem value="divorced">Divorced</MenuItem>
                <MenuItem value="widowed">Widowed</MenuItem>
              </TextField>
            )}
          />

          <Controller
            name="dependents"
            control={control}
            defaultValue=""
            render={({ field }) => <TextField {...field} label="Number of Dependents" type="number" fullWidth />}
          />

          <Controller
            name="employmentStatus"
            control={control}
            defaultValue=""
            render={({ field }) => (
              <TextField {...field} select label="Employment Status" fullWidth>
                <MenuItem value="">Select</MenuItem>
                <MenuItem value="employed">Employed</MenuItem>
                <MenuItem value="unemployed">Unemployed</MenuItem>
                <MenuItem value="selfEmployed">Self-Employed</MenuItem>
              </TextField>
            )}
          />

          <Controller
            name="monthlyIncome"
            control={control}
            defaultValue=""
            render={({ field }) => <TextField {...field} label="Monthly Income" type="number" fullWidth />}
          />

          <Controller
            name="housingStatus"
            control={control}
            defaultValue=""
            render={({ field }) => (
              <TextField {...field} select label="Housing Status" fullWidth>
                <MenuItem value="">Select</MenuItem>
                <MenuItem value="owned">Owned</MenuItem>
                <MenuItem value="rented">Rented</MenuItem>
                <MenuItem value="other">Other</MenuItem>
              </TextField>
            )}
          />

          <Box sx={{ display: "flex", justifyContent: "space-between", mt: 2 }}>
            <Button variant="outlined" onClick={goBack} sx={{ width: "45%" }}>
              Back
            </Button>
            <Button variant="contained" type="submit" sx={{ width: "45%" }}>
              Next
            </Button>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
}
