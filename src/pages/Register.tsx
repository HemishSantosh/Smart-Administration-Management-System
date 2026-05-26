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

const Register = () => {

  const navigate =
    useNavigate();

  const [formData, setFormData] =
    useState({

      name: "",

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

  const handleRegister =
    async () => {

      try {

        console.log(
          "FORM DATA:",
          formData
        );

        /* Register User */

        const registerResponse =
          await axios.post(

            "http://127.0.0.1/sams-backend/api/register.php",

            formData,

            {
              headers: {
                "Content-Type":
                "application/json",
              },
            }

          );

        console.log(
          "REGISTER RESPONSE:",
          registerResponse.data
        );

        if(
          registerResponse.data.success
        ){

          /* Send OTP */

          const otpResponse =
            await axios.post(

              "http://127.0.0.1/sams-backend/api/sendOtp.php",

              JSON.stringify({
                email:
                formData.email
              }),

              {
                headers: {
                  "Content-Type":
                  "application/json",
                },
              }

            );

          console.log(
            "OTP RESPONSE:",
            otpResponse.data
          );

          if(
            otpResponse.data.success
          ){

            alert(
              "OTP Sent To Gmail"
            );

            navigate(

              "/verify-otp",

              {
                state: {
                  email:
                  formData.email
                }
              }

            );

          } else {

            alert(

              otpResponse.data.error

              ||

              otpResponse.data.message

              ||

              "OTP Sending Failed"

            );

          }

        } else {

          alert(

            registerResponse.data.message

            ||

            registerResponse.data.error

            ||

            "Registration Failed"

          );

        }

      } catch (error: any) {

        console.log(
          "FULL ERROR:",
          error
        );

        console.log(
          "ERROR RESPONSE:",
          error?.response?.data
        );

        alert(

          error?.response?.data?.error

          ||

          error?.response?.data?.message

          ||

          JSON.stringify(
            error?.response?.data
          )

          ||

          error.message

          ||

          "Something went wrong"

        );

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

          maxWidth: "500px",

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
          Create Account
        </Typography>

        <TextField
          fullWidth

          label="Full Name"

          name="name"

          value={
            formData.name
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

        <Button
          fullWidth

          variant="contained"

          onClick={
            handleRegister
          }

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
          }}
        >
          Register & Send OTP
        </Button>

      </Paper>

    </Box>

  );

};

export default Register;