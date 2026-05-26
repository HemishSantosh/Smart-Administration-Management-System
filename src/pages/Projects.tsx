import {
  Box,
  Typography,
  Grid,
  Paper,
  Chip,
  LinearProgress,
  TextField,
  MenuItem,
  Button,
} from "@mui/material";

import {
  useEffect,
  useState,
} from "react";

import {
  fetchProjects,
} from "../services/projectService";

import AddProjectModal
from "../components/AddProjectModal";

const Projects = () => {

  const [projects, setProjects] =
    useState<any[]>([]);

  const [statusFilter,
    setStatusFilter] =
    useState("All");

  const [open,
    setOpen] =
    useState(false);

  const loadProjects =
    async () => {

      try {

        const data =
          await fetchProjects();

        setProjects(data);

      } catch (error) {

        console.log(error);

      }

    };

  useEffect(() => {

    loadProjects();

  }, []);

  const filteredProjects =
    projects.filter((project) => {

      return (

        statusFilter === "All"

        ||

        project.status ===
        statusFilter

      );

    });

  const getStatusColor =
    (status: string) => {

      switch(status){

        case "Active":
          return "#22C55E";

        case "Pending":
          return "#F59E0B";

        case "Completed":
          return "#2563EB";

        default:
          return "#94A3B8";

      }

    };

  const getPriorityColor =
    (priority: string) => {

      switch(priority){

        case "Critical":
          return "#EF4444";

        case "High":
          return "#F97316";

        case "Medium":
          return "#EAB308";

        default:
          return "#22C55E";

      }

    };

  return (

    <Box
      sx={{
        pb: 5,
      }}
    >

      {/* Header */}

      <Box
        sx={{
          display: "flex",

          justifyContent:
          "space-between",

          alignItems: "center",

          mb: 6,

          flexWrap: "wrap",

          gap: 3,
        }}
      >

        <Typography
          variant="h4"

          sx={{
            color: "#E5E7EB",
            fontWeight: "bold",
          }}
        >
          Projects Management
        </Typography>

        <Box
          sx={{
            display: "flex",
            gap: 2,
            flexWrap: "wrap",
          }}
        >

          {/* Filter */}

          <TextField
            select
            value={statusFilter}

            onChange={(e) =>
              setStatusFilter(
                e.target.value
              )
            }

            sx={{

              minWidth: "220px",

              backgroundColor:
              "#111827",

              borderRadius:
              "12px",

              "& .MuiInputBase-input":
              {
                color: "#fff",
                py: 1.5,
              },

              "& .MuiSvgIcon-root":
              {
                color: "#fff",
              },

              "& fieldset": {
                border: "none",
              },

            }}
          >

            <MenuItem value="All">
              All Projects
            </MenuItem>

            <MenuItem value="Active">
              Active
            </MenuItem>

            <MenuItem value="Pending">
              Pending
            </MenuItem>

            <MenuItem value="Completed">
              Completed
            </MenuItem>

          </TextField>

          {/* Add Button */}

          <Button
            variant="contained"

            onClick={() =>
              setOpen(true)
            }

            sx={{
              backgroundColor:
              "#2563EB",

              borderRadius:
              "12px",

              px: 4,

              py: 1.5,

              fontWeight:
              "bold",

              textTransform:
              "none",
            }}
          >
            Add Project
          </Button>

        </Box>

      </Box>

      {/* Analytics Cards */}

      <Grid
        container
        spacing={4}
        sx={{
          mb: 6,
        }}
      >

        {[
          {
            title:
            "Total Projects",

            value:
            projects.length,
          },

          {
            title:
            "Active Projects",

            value:
            projects.filter(
              (project) =>
              project.status ===
              "Active"
            ).length,
          },

          {
            title:
            "Completed",

            value:
            projects.filter(
              (project) =>
              project.status ===
              "Completed"
            ).length,
          },

          {
            title:
            "Critical Projects",

            value:
            projects.filter(
              (project) =>
              project.priority ===
              "Critical"
            ).length,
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
                "140px",

                display: "flex",

                flexDirection:
                "column",

                justifyContent:
                "center",

                transition:
                "0.3s",

                "&:hover": {

                  transform:
                  "translateY(-5px)",

                  boxShadow:
                  "0px 0px 20px rgba(37,99,235,0.20)",
                },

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

      {/* Project Cards */}

      <Grid
        container
        spacing={4}
      >

        {filteredProjects.map(
          (project) => (

          <Grid
            item
            xs={12}
            md={6}
            xl={4}
            key={project.id}
          >

            <Paper
              sx={{

                backgroundColor:
                "#111827",

                padding: 4,

                borderRadius:
                "28px",

                color: "#fff",

                height: "100%",

                minHeight:
                "380px",

                transition: "0.3s",

                display: "flex",

                flexDirection:
                "column",

                justifyContent:
                "space-between",

                "&:hover": {

                  transform:
                  "translateY(-6px)",

                  boxShadow:
                  "0px 0px 24px rgba(37,99,235,0.25)",
                },

              }}
            >

              <Box>

                {/* Top */}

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
                    fontWeight="bold"
                  >
                    {
                      project.project_name
                    }
                  </Typography>

                  <Chip
                    label={project.status}

                    sx={{

                      backgroundColor:
                      getStatusColor(
                        project.status
                      ),

                      color: "#fff",

                      fontWeight:
                      "bold",
                    }}
                  />

                </Box>

                {/* Description */}

                <Typography
                  sx={{
                    color: "#CBD5E1",
                    mb: 4,
                    lineHeight: 1.8,
                  }}
                >
                  {
                    project.description
                  }
                </Typography>

                {/* Progress */}

                <Typography
                  sx={{
                    mb: 1,
                    fontWeight:
                    "bold",
                  }}
                >
                  Progress
                </Typography>

                <LinearProgress
                  variant="determinate"

                  value={
                    Number(
                      project.progress
                    )
                  }

                  sx={{
                    height: 12,
                    borderRadius: 12,
                    mb: 2,
                  }}
                />

                <Typography
                  sx={{
                    mb: 4,
                    color:
                    "#CBD5E1",
                  }}
                >
                  {
                    project.progress
                  }%
                  Completed
                </Typography>

              </Box>

              <Box>

                {/* Priority */}

                <Chip
                  label={
                    project.priority
                  }

                  sx={{

                    backgroundColor:
                    getPriorityColor(
                      project.priority
                    ),

                    color: "#fff",

                    mb: 3,

                    fontWeight:
                    "bold",
                  }}
                />

                {/* Details */}

                <Typography
                  sx={{ mb: 1.5 }}
                >
                  Team Lead:
                  {" "}
                  {project.team_lead}
                </Typography>

                <Typography
                  sx={{ mb: 1.5 }}
                >
                  Deadline:
                  {" "}
                  {project.deadline}
                </Typography>

                <Typography>
                  Budget:
                  {" "}
                  ₹
                  {project.budget}
                </Typography>

              </Box>

            </Paper>

          </Grid>

        ))}

      </Grid>

      {/* Modal */}

      <AddProjectModal

        open={open}

        handleClose={() =>
          setOpen(false)
        }

        refreshProjects={
          loadProjects
        }

      />

    </Box>

  );
};

export default Projects;