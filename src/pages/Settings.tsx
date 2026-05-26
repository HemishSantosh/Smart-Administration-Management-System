import {
  Box,
  Typography,
  Grid,
  Paper,
  TextField,
  Switch,
  FormControlLabel,
  Button,
  Divider,
} from "@mui/material";

import {
  useState,
} from "react";

const Settings = () => {

  const [settings, setSettings] =
    useState({

      companyName:
      "SAMS Enterprise",

      adminEmail:
      "admin@sams.com",

      notifications:
      true,

      darkMode:
      true,

      autoBackup:
      false,

      twoFactor:
      true,

    });

  const handleChange =
    (e: any) => {

      const {
        name,
        value,
      } = e.target;

      setSettings({

        ...settings,

        [name]: value,

      });

    };

  const handleSwitch =
    (e: any) => {

      setSettings({

        ...settings,

        [e.target.name]:
        e.target.checked,

      });

    };

  const handleSave =
    () => {

      alert(
        "Settings Saved Successfully"
      );

    };

  return (

    <Box
      sx={{
        pb: 5,
      }}
    >

      {/* Header */}

      <Typography
        variant="h4"

        sx={{
          color: "#E5E7EB",

          fontWeight: "bold",

          mb: 5,
        }}
      >
        Settings
      </Typography>

      <Grid
        container
        spacing={4}
      >

        {/* Left Section */}

        <Grid
          item
          xs={12}
          lg={8}
        >

          <Paper
            sx={{

              backgroundColor:
              "#111827",

              padding: 5,

              borderRadius:
              "28px",

              color: "#fff",
            }}
          >

            {/* Company Settings */}

            <Typography
              variant="h5"

              fontWeight="bold"

              sx={{
                mb: 4,
              }}
            >
              Company Settings
            </Typography>

            <Grid
              container
              spacing={3}
            >

              <Grid
                item
                xs={12}
                md={6}
              >

                <TextField
                  fullWidth

                  label="Company Name"

                  name="companyName"

                  value={
                    settings.companyName
                  }

                  onChange={
                    handleChange
                  }

                  sx={{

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

              </Grid>

              <Grid
                item
                xs={12}
                md={6}
              >

                <TextField
                  fullWidth

                  label="Admin Email"

                  name="adminEmail"

                  value={
                    settings.adminEmail
                  }

                  onChange={
                    handleChange
                  }

                  sx={{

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

              </Grid>

            </Grid>

            <Divider
              sx={{
                my: 5,

                borderColor:
                "#334155",
              }}
            />

            {/* Preferences */}

            <Typography
              variant="h5"

              fontWeight="bold"

              sx={{
                mb: 4,
              }}
            >
              Preferences
            </Typography>

            <Box
              sx={{
                display: "flex",

                flexDirection:
                "column",

                gap: 2,
              }}
            >

              <FormControlLabel
                control={

                  <Switch

                    checked={
                      settings.notifications
                    }

                    onChange={
                      handleSwitch
                    }

                    name="notifications"
                  />

                }

                label="Enable Notifications"
              />

              <FormControlLabel
                control={

                  <Switch

                    checked={
                      settings.darkMode
                    }

                    onChange={
                      handleSwitch
                    }

                    name="darkMode"
                  />

                }

                label="Dark Mode"
              />

              <FormControlLabel
                control={

                  <Switch

                    checked={
                      settings.autoBackup
                    }

                    onChange={
                      handleSwitch
                    }

                    name="autoBackup"
                  />

                }

                label="Automatic Backup"
              />

              <FormControlLabel
                control={

                  <Switch

                    checked={
                      settings.twoFactor
                    }

                    onChange={
                      handleSwitch
                    }

                    name="twoFactor"
                  />

                }

                label="Two Factor Authentication"
              />

            </Box>

            {/* Save Button */}

            <Button
              variant="contained"

              onClick={handleSave}

              sx={{

                mt: 5,

                backgroundColor:
                "#2563EB",

                borderRadius:
                "12px",

                px: 5,

                py: 1.5,

                fontWeight:
                "bold",

                textTransform:
                "none",
              }}
            >
              Save Settings
            </Button>

          </Paper>

        </Grid>

        {/* Right Section */}

        <Grid
          item
          xs={12}
          lg={4}
        >

          <Paper
            sx={{

              backgroundColor:
              "#111827",

              padding: 5,

              borderRadius:
              "28px",

              color: "#fff",

              height: "100%",
            }}
          >

            <Typography
              variant="h5"

              fontWeight="bold"

              sx={{
                mb: 4,
              }}
            >
              System Information
            </Typography>

            <Box
              sx={{
                display: "flex",

                flexDirection:
                "column",

                gap: 3,
              }}
            >

              <Box>

                <Typography
                  sx={{
                    color:
                    "#94A3B8",
                  }}
                >
                  Version
                </Typography>

                <Typography
                  variant="h6"
                >
                  SAMS v2.0
                </Typography>

              </Box>

              <Box>

                <Typography
                  sx={{
                    color:
                    "#94A3B8",
                  }}
                >
                  Database
                </Typography>

                <Typography
                  variant="h6"
                >
                  MySQL Connected
                </Typography>

              </Box>

              <Box>

                <Typography
                  sx={{
                    color:
                    "#94A3B8",
                  }}
                >
                  Backend
                </Typography>

                <Typography
                  variant="h6"
                >
                  PHP API Running
                </Typography>

              </Box>

              <Box>

                <Typography
                  sx={{
                    color:
                    "#94A3B8",
                  }}
                >
                  Frontend
                </Typography>

                <Typography
                  variant="h6"
                >
                  React + TypeScript
                </Typography>

              </Box>

            </Box>

          </Paper>

        </Grid>

      </Grid>

    </Box>

  );
};

export default Settings;