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

export default function Step1() {
  const { control, handleSubmit } = useForm();
  const navigate = useNavigate();

  const onSubmit = (data) => {
    console.log("Step 1 data:", data);
    navigate("/step2");
  };

  return (
    <Box
      sx={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        bgcolor: "#f0f2f5", // background color for full page
      }}
    >
      <Paper
        elevation={6}
        sx={{
          p: 4,
          width: "100%",
          maxWidth: 500, // card width
        }}
      >
        <Typography variant="h5" gutterBottom align="center">
          Step 1 — Personal Information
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
            name="name"
            control={control}
            defaultValue=""
            render={({ field }) => <TextField {...field} label="Name" required fullWidth />}
          />

          <Controller
            name="nationalId"
            control={control}
            defaultValue=""
            render={({ field }) => <TextField {...field} label="National ID" fullWidth />}
          />

          <Controller
            name="dob"
            control={control}
            defaultValue=""
            render={({ field }) => (
              <TextField {...field} label="Date of Birth" type="date" InputLabelProps={{ shrink: true }} fullWidth />
            )}
          />

          <Controller
            name="gender"
            control={control}
            defaultValue=""
            render={({ field }) => (
              <TextField {...field} select label="Gender" fullWidth>
                <MenuItem value="">Select</MenuItem>
                <MenuItem value="female">Female</MenuItem>
                <MenuItem value="male">Male</MenuItem>
                <MenuItem value="other">Other</MenuItem>
              </TextField>
            )}
          />

          <Controller
            name="address"
            control={control}
            defaultValue=""
            render={({ field }) => <TextField {...field} label="Address" fullWidth />}
          />

          <Controller
            name="city"
            control={control}
            defaultValue=""
            render={({ field }) => <TextField {...field} label="City" fullWidth />}
          />

          <Controller
            name="phone"
            control={control}
            defaultValue=""
            render={({ field }) => <TextField {...field} label="Phone" fullWidth />}
          />

          <Controller
            name="email"
            control={control}
            defaultValue=""
            render={({ field }) => <TextField {...field} label="Email" type="email" fullWidth />}
          />

          <Button variant="contained" type="submit" sx={{ mt: 2, alignSelf: "center", width: "50%" }}>
            Next
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}
