import {
  Box,
  Typography,
  Grid,
  Paper,
  Button,
} from "@mui/material";

import {
  useEffect,
  useState,
} from "react";

import axios from "axios";

const Report = () => {

  const [reportData, setReportData] =
    useState<any>({

      employees: 0,

      projects: 0,

      activeProjects: 0,

      budget: 0,

    });

  const loadReports =
    async () => {

      try {

        const response =
          await axios.get(
            "http://localhost/sams-backend/api/getReports.php"
          );

        setReportData(
          response.data
        );

      } catch (error) {

        console.log(error);

      }

    };

  useEffect(() => {

    loadReports();

  }, []);

  return (

    <Box>

      {/* Header */}

      <Box
        sx={{
          display: "flex",

          justifyContent:
          "space-between",

          alignItems: "center",

          mb: 5,
        }}
      >

        <Typography
          variant="h4"

          sx={{
            color: "#E5E7EB",

            fontWeight: "bold",
          }}
        >
          Reports & Analytics
        </Typography>

        <Button
          variant="contained"

          sx={{
            backgroundColor:
            "#2563EB",

            borderRadius:
            "12px",

            px: 4,
          }}
        >
          Download Report
        </Button>

      </Box>

      {/* Report Cards */}

      <Grid
        container
        spacing={4}
      >

        {[
          {
            title:
            "Total Employees",

            value:
            reportData.employees,
          },

          {
            title:
            "Total Projects",

            value:
            reportData.projects,
          },

          {
            title:
            "Active Projects",

            value:
            reportData.activeProjects,
          },

          {
            title:
            "Total Budget",

            value:
            `₹${reportData.budget}`,
          },

        ].map((card) => (

          <Grid
            item
            xs={12}
            sm={6}
            lg={3}
            key={card.title}
          >

            <Paper
              sx={{

                backgroundColor:
                "#111827",

                padding: 4,

                borderRadius:
                "24px",

                color: "#fff",

                minHeight:
                "160px",

                display: "flex",

                flexDirection:
                "column",

                justifyContent:
                "center",
              }}
            >

              <Typography
                sx={{
                  color:
                  "#94A3B8",

                  mb: 2,
                }}
              >
                {card.title}
              </Typography>

              <Typography
                variant="h3"

                fontWeight="bold"
              >
                {card.value}
              </Typography>

            </Paper>

          </Grid>

        ))}

      </Grid>

      {/* Summary */}

      <Paper
        sx={{

          mt: 6,

          backgroundColor:
          "#111827",

          padding: 5,

          borderRadius:
          "28px",

          color: "#fff",
        }}
      >

        <Typography
          variant="h5"

          fontWeight="bold"

          sx={{
            mb: 3,
          }}
        >
          Enterprise Summary
        </Typography>

        <Typography
          sx={{
            color: "#CBD5E1",

            lineHeight: 2,
          }}
        >

          Current organization contains
          {" "}
          <strong>
            {reportData.employees}
          </strong>
          {" "}
          employees and
          {" "}
          <strong>
            {reportData.projects}
          </strong>
          {" "}
          projects.

          Active projects:
          {" "}
          <strong>
            {reportData.activeProjects}
          </strong>

          {" "}with total budget:
          {" "}

          <strong>
            ₹{reportData.budget}
          </strong>

        </Typography>

      </Paper>

    </Box>

  );
};

export default Report;