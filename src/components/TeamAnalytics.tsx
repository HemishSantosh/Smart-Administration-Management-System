import {
  Paper,
  Typography,
  Grid,
  Box,
} from "@mui/material";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

import {
  useEffect,
  useState,
} from "react";

import axios from "axios";

const COLORS = [
  "#2563EB",
  "#22C55E",
  "#F59E0B",
  "#EF4444",
  "#8B5CF6",
];

const TeamAnalytics = () => {

  const [data, setData] =
    useState<any[]>([]);

  const loadAnalytics =
    async () => {

      try {

        const response =
          await axios.get(
            "http://localhost/sams-backend/api/getTeamAnalytics.php"
          );

        setData(response.data);

      } catch (error) {

        console.log(error);

      }

    };

  useEffect(() => {

    loadAnalytics();

  }, []);

  return (

    <Grid
      container
      spacing={3}
      sx={{
  mb: 5,
  mt: 3,
}}
    >

      {/* Pie Chart */}

      <Grid
        item
        xs={12}
        lg={5}
      >

        <Paper
          sx={{
            backgroundColor:
            "#111827",

            padding: 4,

            borderRadius:
            "24px",

            height: "500px",

            width: "100%",
          }}
        >

          <Typography
            variant="h5"
            sx={{
              color: "#fff",
              mb: 3,
              fontWeight: "bold",
            }}
          >
            Department Distribution
          </Typography>

          <ResponsiveContainer
            width="100%"
            height="90%"
          >

            <PieChart>

              <Pie
                data={data}
                dataKey="total"
                nameKey="department"
                outerRadius={150}
                innerRadius={70}
                paddingAngle={4}
                label
              >

                {data.map(
                  (entry, index) => (

                  <Cell
                    key={index}

                    fill={
                      COLORS[
                        index %
                        COLORS.length
                      ]
                    }
                  />

                ))}

              </Pie>

              <Tooltip />

              <Legend />

            </PieChart>

          </ResponsiveContainer>

        </Paper>

      </Grid>

      {/* Bar Chart */}

      <Grid
        item
        xs={12}
        lg={7}
      >

        <Paper
          sx={{
            backgroundColor:
            "#111827",

            padding: 4,

            borderRadius:
            "24px",

            height: "500px",

            width: "100%",
          }}
        >

          <Box
            sx={{
              display: "flex",
              justifyContent:
              "space-between",

              alignItems: "center",

              mb: 3,
            }}
          >

            <Typography
              variant="h5"
              sx={{
                color: "#fff",
                fontWeight: "bold",
              }}
            >
              Team Analytics
            </Typography>

          </Box>

          <ResponsiveContainer
            width="100%"
            height="88%"
          >

            <BarChart
              data={data}
              barSize={60}
            >

              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#334155"
              />

              <XAxis
                dataKey="department"
                stroke="#CBD5E1"

                tick={{
                  fontSize: 14,
                }}
              />

              <YAxis
                stroke="#CBD5E1"
              />

              <Tooltip />

              <Bar
                dataKey="total"
                fill="#2563EB"
                radius={[10,10,0,0]}
              />

            </BarChart>

          </ResponsiveContainer>

        </Paper>

      </Grid>

    </Grid>

  );
};

export default TeamAnalytics;