import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
} from "@mui/material";

import {
  useState,
} from "react";

import axios from "axios";

import {
  useNavigate,
  useLocation,
} from "react-router-dom";

const VerifyOtp = () => {

  const navigate =
    useNavigate();

  const location =
    useLocation();

  const email =
    location.state?.email;

  const [otp, setOtp] =
    useState("");

  const handleVerify =
    async () => {

      try {

        const response =
          await axios.post(

            "http://localhost/sams-backend/api/verifyOtp.php",

            {

              email,

              otp,

            }

          );

        if(
          response.data.success
        ){

          alert(
            "OTP Verified"
          );

          navigate("/login");

        } else {

          alert(
            "Invalid OTP"
          );

        }

      } catch (error) {

        console.log(error);

      }

    };

  return (

    <Box
      sx={{

        minHeight: "100vh",

        display: "flex",

        justifyContent:
        "center",

        alignItems: "center",

        backgroundColor:
        "#0F172A",

        padding: 3,
      }}
    >

      <Paper
        sx={{

          width: "100%",

          maxWidth: "450px",

          padding: 5,

          borderRadius:
          "28px",

          backgroundColor:
          "#111827",

          color: "#fff",
        }}
      >

        <Typography
          variant="h4"

          fontWeight="bold"

          sx={{
            mb: 4,

            textAlign: "center",
          }}
        >
          Verify OTP
        </Typography>

        <Typography
          sx={{
            mb: 3,

            color: "#CBD5E1",
          }}
        >
          OTP sent to:
          {" "}
          {email}
        </Typography>

        <TextField
          fullWidth

          label="Enter OTP"

          value={otp}

          onChange={(e) =>
            setOtp(
              e.target.value
            )
          }

          sx={{

            mb: 4,

            "& .MuiInputBase-input":
            {
              color: "#fff",
            },

            "& .MuiInputLabel-root":
            {
              color: "#94A3B8",
            },

            "& fieldset": {
              borderColor:
              "#334155",
            },

          }}
        />

        <Button
          fullWidth

          variant="contained"

          onClick={handleVerify}

          sx={{

            backgroundColor:
            "#2563EB",

            height: "50px",

            borderRadius:
            "12px",

            fontWeight:
            "bold",
          }}
        >
          Verify OTP
        </Button>

      </Paper>

    </Box>

  );
};

export default VerifyOtp;