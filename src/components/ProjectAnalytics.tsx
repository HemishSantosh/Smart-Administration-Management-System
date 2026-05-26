import {
  Paper,
  Typography,
} from "@mui/material";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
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
];

const ProjectAnalytics = () => {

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
        height: "500px",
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
        Project Distribution
      </Typography>

      <ResponsiveContainer
        width="100%"
        height="85%"
      >

        <PieChart>

          <Pie
            data={data}
            dataKey="total"
            nameKey="status"
            outerRadius={120}
            innerRadius={60}
            paddingAngle={5}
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

              )
            )}

          </Pie>

          <Tooltip />

          <Legend />

        </PieChart>

      </ResponsiveContainer>

    </Paper>

  );
};

export default ProjectAnalytics;