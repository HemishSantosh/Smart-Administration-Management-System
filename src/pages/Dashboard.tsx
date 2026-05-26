import {
  Typography,
  Box,
  Grid,
} from "@mui/material";

import DashboardCards
from "../components/DashboardCards";

import EmployeeTable
from "../components/EmployeeTable";

import DashboardChart
from "../components/Charts/DashboardChart";

import ProjectAnalytics
from "../components/ProjectAnalytics";

const Dashboard = () => {

  return (

    <Box
      sx={{
        width: "100%",
        pr: 2,
      }}
    >

      {/* Heading */}

      <Typography
        variant="h4"
        sx={{
          color: "#E5E7EB",
          fontWeight: "bold",
          mb: 4,
        }}
      >
        Dashboard
      </Typography>

      {/* Cards */}

      <DashboardCards />

      {/* Charts */}

      <Grid
        container
        spacing={3}
        sx={{
          mt: 2,
          mb: 4,
        }}
      >

        {/* Bar Chart */}

        <Grid
          item
          xs={12}
          lg={8}
        >

          <DashboardChart />

        </Grid>

        {/* Pie Chart */}

        <Grid
          item
          xs={12}
          lg={4}
        >

          <ProjectAnalytics />

        </Grid>

      </Grid>

      {/* Table */}

      <EmployeeTable />

    </Box>

  );
};

export default Dashboard;