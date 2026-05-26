import {
  Box,
  Typography,
  Paper,
  Chip,
} from "@mui/material";

import {
  useEffect,
  useState,
} from "react";

import axios from "axios";

const RecentModification = () => {

  const [activities, setActivities] =
    useState<any[]>([]);

  const loadActivities =
    async () => {

      try {

        const response =
          await axios.get(
            "http://localhost/sams-backend/api/getRecentModifications.php"
          );

        setActivities(
          response.data
        );

      } catch (error) {

        console.log(error);

      }

    };

  useEffect(() => {

    loadActivities();

  }, []);

  const getColor =
    (type: string) => {

      switch(type){

        case "Employee Added":
          return "#22C55E";

        case "Project Updated":
          return "#2563EB";

        case "Employee Deleted":
          return "#EF4444";

        default:
          return "#F59E0B";

      }

    };

  return (

    <Box>

      {/* Header */}

      <Typography
        variant="h4"

        sx={{
          color: "#E5E7EB",

          fontWeight: "bold",

          mb: 5,
        }}
      >
        Recent Modifications
      </Typography>

      {/* Timeline */}

      <Box
        sx={{
          position: "relative",

          pl: 4,
        }}
      >

        {/* Vertical Line */}

        <Box
          sx={{
            position: "absolute",

            left: "14px",

            top: 0,

            bottom: 0,

            width: "3px",

            backgroundColor:
            "#334155",
          }}
        />

        {activities.map(
          (activity, index) => (

          <Box
            key={activity.id}

            sx={{
              position: "relative",

              mb: 4,
            }}
          >

            {/* Dot */}

            <Box
              sx={{
                position: "absolute",

                left: "-28px",

                top: "30px",

                width: "18px",

                height: "18px",

                borderRadius: "50%",

                backgroundColor:
                getColor(
                  activity.action_type
                ),

                border:
                "4px solid #0F172A",
              }}
            />

            {/* Card */}

            <Paper
              sx={{

                backgroundColor:
                "#111827",

                padding: 4,

                borderRadius:
                "24px",

                color: "#fff",

                transition: "0.3s",

                "&:hover": {

                  transform:
                  "translateY(-4px)",

                  boxShadow:
                  "0px 0px 20px rgba(37,99,235,0.20)",
                },

              }}
            >

              <Box
                sx={{
                  display: "flex",

                  justifyContent:
                  "space-between",

                  alignItems: "center",

                  mb: 2,

                  flexWrap: "wrap",

                  gap: 2,
                }}
              >

                <Typography
                  variant="h6"

                  fontWeight="bold"
                >
                  {
                    activity.action_type
                  }
                </Typography>

                <Chip
                  label={
                    new Date(
                      activity.created_at
                    ).toLocaleString()
                  }

                  sx={{
                    backgroundColor:
                    "#1E293B",

                    color: "#CBD5E1",
                  }}
                />

              </Box>

              <Typography
                sx={{
                  color: "#CBD5E1",

                  lineHeight: 1.8,
                }}
              >
                {
                  activity.description
                }
              </Typography>

            </Paper>

          </Box>

        ))}

      </Box>

    </Box>

  );
};

export default RecentModification;