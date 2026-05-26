import {
  Grid,
  Paper,
  Typography,
} from "@mui/material";

import {
  useEffect,
  useState,
} from "react";

import axios from "axios";

const DashboardCards = () => {

  const [stats, setStats] =
    useState({

      totalEmployees: 0,

      activeEmployees: 0,

      departments: 0,

      managers: 0,

    });

  const loadStats =
    async () => {

      try {

        const response =
          await axios.get(
            "http://localhost/sams-backend/api/getDashboardStats.php"
          );

        setStats(response.data);

      } catch (error) {

        console.log(error);

      }

    };

  useEffect(() => {

    loadStats();

  }, []);

  const cards = [

    {
      title:
      "Total Employees",

      value:
      stats.totalEmployees,
    },

    {
      title:
      "Departments",

      value:
      stats.departments,
    },

    {
      title:
      "Managers",

      value:
      stats.managers,
    },

    {
      title:
      "Active Employees",

      value:
      stats.activeEmployees,
    },

  ];

  return (

    <Grid
      container
      spacing={3}
    >

      {cards.map((card) => (

        <Grid
          item
          xs={12}
          sm={6}
          md={3}
          key={card.title}
        >

          <Paper
            sx={{

              backgroundColor:
              "#111827",

              padding: 3,

              borderRadius:
              "20px",

              color: "#E5E7EB",

              boxShadow:
              "0px 0px 15px rgba(96,165,250,0.15)",

            }}
          >

            <Typography
              sx={{
                color: "#94A3B8",
              }}
            >
              {card.title}
            </Typography>

            <Typography
              variant="h4"
              sx={{
                fontWeight: "bold",
                mt: 1,
              }}
            >
              {card.value}
            </Typography>

          </Paper>

        </Grid>

      ))}

    </Grid>

  );
};

export default DashboardCards;