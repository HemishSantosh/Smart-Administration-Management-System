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
} from "react-router-dom";

const Login = () => {

  const navigate =
    useNavigate();

  const [formData, setFormData] =
    useState({

      email: "",

      password: "",

    });

  const handleChange =
    (e: any) => {

      setFormData({

        ...formData,

        [e.target.name]:
        e.target.value,

      });

    };

  const handleLogin =
    async () => {

      try {

        const response =
          await axios.post(

            "http://localhost/sams-backend/api/login.php",

            formData

          );

        if(
          response.data.success
        ){

          localStorage.setItem(

            "user",

            JSON.stringify(
              response.data.user
            )

          );

          navigate("/");

        } else {

          alert(
            response.data.message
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
          SAMS Login
        </Typography>

        {/* Email */}

        <TextField
          fullWidth

          label="Email"

          name="email"

          value={
            formData.email
          }

          onChange={
            handleChange
          }

          sx={{

            mb: 3,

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

        {/* Password */}

        <TextField
          fullWidth

          type="password"

          label="Password"

          name="password"

          value={
            formData.password
          }

          onChange={
            handleChange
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

        {/* Login Button */}

        <Button
          fullWidth

          variant="contained"

          onClick={handleLogin}

          sx={{

            backgroundColor:
            "#2563EB",

            height: "50px",

            borderRadius:
            "12px",

            fontWeight:
            "bold",

            textTransform:
            "none",

            mb: 3,
          }}
        >
          Login
        </Button>

        {/* Register Option */}

        <Typography
          sx={{
            textAlign: "center",

            color: "#CBD5E1",
          }}
        >
          Don’t have an account?
        </Typography>

        <Button
          fullWidth

          variant="outlined"

          onClick={() =>
            navigate(
              "/register"
            )
          }

          sx={{

            mt: 2,

            borderColor:
            "#2563EB",

            color:
            "#2563EB",

            height: "48px",

            borderRadius:
            "12px",

            textTransform:
            "none",

            fontWeight:
            "bold",
          }}
        >
          Create Account
        </Button>

      </Paper>

    </Box>

  );
};

export default Login;