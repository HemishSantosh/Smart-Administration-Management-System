import {
  Paper,
  Typography,
} from "@mui/material";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

import {
  useEffect,
  useState,
} from "react";

import axios from "axios";

const DashboardChart = () => {

  const [data, setData] =
    useState<any[]>([]);

  const loadProjectStats =
    async () => {

      try {

        const response =
          await axios.get(
            "http://localhost/sams-backend/api/getProjectStats.php"
          );

        setData(response.data);

      } catch (error) {

        console.log(error);

      }

    };

  useEffect(() => {

    loadProjectStats();

  }, []);

  return (

    <Paper
      sx={{
        backgroundColor: "#111827",
        padding: 3,
        borderRadius: "24px",
        height: "85%",
      }}
    >

      <Typography
        variant="h6"
        sx={{
          color: "#fff",
          mb: 3,
          fontWeight: "bold",
        }}
      >
        Project Status Analytics
      </Typography>

      <ResponsiveContainer
        width="100%"
        height="90%"
      >

        <BarChart data={data}>

          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#334155"
          />

          <XAxis
            dataKey="status"
            stroke="#CBD5E1"
          />

          <YAxis stroke="#CBD5E1" />

          <Tooltip />

          <Bar
            dataKey="total"
            fill="#2563EB"
            radius={[10, 10, 0, 0]}
          />

        </BarChart>

      </ResponsiveContainer>

    </Paper>

  );
};

export default DashboardChart;