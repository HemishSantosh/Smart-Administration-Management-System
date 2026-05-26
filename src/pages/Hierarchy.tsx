import {
  Box,
  Typography,
  Grid,
  Paper,
  TextField,
  MenuItem,
  Button,
} from "@mui/material";

import {
  useEffect,
  useState,
} from "react";

import {
  fetchHierarchy,
} from "../services/hierarchyService";

import EmployeeProfileModal
from "../components/EmployeeProfileModal";

import HierarchyTree
from "../components/HierarchyTree";

import AddHierarchyEmployee
from "../components/AddHierarchyEmployee";

import TeamAnalytics
from "../components/TeamAnalytics";

const Hierarchy = () => {

  const [employees, setEmployees] =
    useState<any[]>([]);

  const [selectedEmployee, setSelectedEmployee] =
    useState<any>(null);

  const [open, setOpen] =
    useState(false);

  const [addOpen, setAddOpen] =
    useState(false);

  const [departmentFilter,
    setDepartmentFilter] =
    useState("All");

  const loadHierarchy =
    async () => {

      try {

        const data =
          await fetchHierarchy();

        setEmployees(data);

      } catch (error) {

        console.log(error);

      }

    };

  useEffect(() => {

    loadHierarchy();

  }, []);

  const filteredEmployees =
    employees.filter((employee) => {

      return (

        departmentFilter ===
        "All"

        ||

        employee.department ===
        departmentFilter

      );

    });

  return (

    <Box>

      {/* Header */}

      <Box
        sx={{
          display: "flex",
          justifyContent:
            "space-between",

          alignItems: "center",

          mb: 4,

          flexWrap: "wrap",

          gap: 2,
        }}
      >

        <Typography
          variant="h4"
          sx={{
            color: "#E5E7EB",
            fontWeight: "bold",
          }}
        >
          Organization Hierarchy
        </Typography>

        <Button
          variant="contained"

          onClick={() =>
            setAddOpen(true)
          }

          sx={{
            backgroundColor:
            "#2563EB",

            borderRadius:
            "10px",

            px: 3,
          }}
        >
          Add Team Member
        </Button>

      </Box>

      {/* Analytics Cards */}

      <Grid
        container
        spacing={3}
        mb={4}
      >

        {/* Total Employees */}

        <Grid item xs={12} md={3}>

          <Paper
            sx={{
              backgroundColor:
              "#111827",

              padding: 3,

              borderRadius:
              "20px",

              color: "#fff",
            }}
          >

            <Typography>
              Total Employees
            </Typography>

            <Typography
              variant="h4"
              fontWeight="bold"
            >
              {employees.length}
            </Typography>

          </Paper>

        </Grid>

        {/* Departments */}

        <Grid item xs={12} md={3}>

          <Paper
            sx={{
              backgroundColor:
              "#111827",

              padding: 3,

              borderRadius:
              "20px",

              color: "#fff",
            }}
          >

            <Typography>
              Departments
            </Typography>

            <Typography
              variant="h4"
              fontWeight="bold"
            >
              {
                [
                  ...new Set(
                    employees.map(
                      (emp) =>
                      emp.department
                    )
                  )
                ].length
              }
            </Typography>

          </Paper>

        </Grid>

        {/* Managers */}

        <Grid item xs={12} md={3}>

          <Paper
            sx={{
              backgroundColor:
              "#111827",

              padding: 3,

              borderRadius:
              "20px",

              color: "#fff",
            }}
          >

            <Typography>
              Managers
            </Typography>

            <Typography
              variant="h4"
              fontWeight="bold"
            >
              {
                employees.filter(
                  (emp) =>
                  emp.permission_role ===
                  "Manager"
                ).length
              }
            </Typography>

          </Paper>

        </Grid>

        {/* Active Employees */}

        <Grid item xs={12} md={3}>

          <Paper
            sx={{
              backgroundColor:
              "#111827",

              padding: 3,

              borderRadius:
              "20px",

              color: "#fff",
            }}
          >

            <Typography>
              Active Employees
            </Typography>

            <Typography
              variant="h4"
              fontWeight="bold"
            >
              {
                employees.filter(
                  (emp) =>
                  emp.status ===
                  "Active"
                ).length
              }
            </Typography>

          </Paper>

        </Grid>

      </Grid>

      {/* Team Analytics */}

      <TeamAnalytics />

      {/* Department Filter */}

      <Box sx={{ mb: 4 }}>

        <TextField
          select
          value={departmentFilter}

          onChange={(e) =>
            setDepartmentFilter(
              e.target.value
            )
          }

          sx={{

            minWidth: "220px",

            backgroundColor:
            "#111827",

            borderRadius:
            "10px",

            "& .MuiInputBase-input":
            {
              color: "#fff",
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
            All Departments
          </MenuItem>

          <MenuItem value="Management">
            Management
          </MenuItem>

          <MenuItem value="Engineering">
            Engineering
          </MenuItem>

          <MenuItem value="Frontend">
            Frontend
          </MenuItem>

          <MenuItem value="Backend">
            Backend
          </MenuItem>

          <MenuItem value="HR">
            HR
          </MenuItem>

        </TextField>

      </Box>

      {/* Organization Tree */}

      <Box sx={{ mt: 4 }}>

        {

          filteredEmployees

          .filter(
            (employee) =>
            employee.manager_id == null
          )

          .map((employee) => (

            <Box
              key={employee.id}

              onClick={() => {

                setSelectedEmployee(
                  employee
                );

                setOpen(true);

              }}
            >

              <HierarchyTree

                employee={employee}

                employees={
                  filteredEmployees
                }

                refreshHierarchy={
                  loadHierarchy
                }

              />

            </Box>

          ))

        }

      </Box>

      {/* Employee Profile Modal */}

      <EmployeeProfileModal
        open={open}
        handleClose={() =>
          setOpen(false)
        }
        employee={selectedEmployee}
      />

      {/* Add Employee Modal */}

      <AddHierarchyEmployee

        open={addOpen}

        handleClose={() =>
          setAddOpen(false)
        }

        refreshHierarchy={
          loadHierarchy
        }

      />

    </Box>

  );
};

export default Hierarchy;