import {
  Box,
  Paper,
  Typography,
  TextField,
  MenuItem,
  Button,
} from "@mui/material";

import { DataGrid } from "@mui/x-data-grid";

import { useEffect, useState } from "react";

import { CSVLink } from "react-csv";

import AddEmployee from "./AddEmployee";

import { fetchEmployees } from "../services/employeeService";

const columns = [
  {
    field: "id",
    headerName: "ID",
    width: 90,
  },
  {
    field: "name",
    headerName: "Employee Name",
    width: 220,
  },
  {
    field: "email",
    headerName: "Email",
    width: 250,
  },
  {
    field: "role",
    headerName: "Role",
    width: 220,
  },
  {
    field: "status",
    headerName: "Status",
    width: 150,
  },
];

const EmployeeTable = () => {

  const [employees, setEmployees] =
    useState<any[]>([]);

  const [search, setSearch] =
    useState("");

  const [statusFilter, setStatusFilter] =
    useState("All");

  const [open, setOpen] =
    useState(false);

  const loadEmployees = async () => {

    try {

      const data =
        await fetchEmployees();

      console.log(
        "EMPLOYEE API:",
        data
      );

      if (Array.isArray(data)) {

        setEmployees(data);

      } else {

        setEmployees([]);

      }

    } catch (error) {

      console.log(error);

      setEmployees([]);

    }

  };

  useEffect(() => {

    loadEmployees();

  }, []);

  const filteredEmployees =
    employees.filter((employee: any) => {

      const matchesSearch =
        employee.name
          ?.toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const matchesStatus =
        statusFilter === "All" ||

        employee.status ===
        statusFilter;

      return (
        matchesSearch &&
        matchesStatus
      );

    });

  return (

    <>

      <Paper
        sx={{
          backgroundColor: "#111827",
          padding: 3,
          borderRadius: "20px",
          mt: 4,
        }}
      >

        {/* Header */}

        <Box
          sx={{
            display: "flex",
            justifyContent:
              "space-between",

            alignItems: "center",

            mb: 3,

            flexWrap: "wrap",

            gap: 2,
          }}
        >

          <Typography
            variant="h6"
            sx={{
              color: "#E5E7EB",
              fontWeight: "bold",
            }}
          >
            Employees
          </Typography>

          <Button
            variant="contained"
            onClick={() =>
              setOpen(true)
            }

            sx={{
              backgroundColor:
              "#2563EB",
            }}
          >
            Add Employee
          </Button>

        </Box>

        {/* Search Filter Export */}

        <Box
          sx={{
            display: "flex",
            gap: 2,
            mb: 3,
            flexWrap: "wrap",
          }}
        >

          <TextField
            fullWidth
            placeholder="Search Employee"

            value={search}

            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }

            sx={{
              backgroundColor:
              "#1E293B",

              borderRadius:
              "10px",

              flex: 1,

              input: {
                color: "#fff",
              },

              "& fieldset": {
                border: "none",
              },
            }}
          />

          <TextField
            select
            value={statusFilter}

            onChange={(e) =>
              setStatusFilter(
                e.target.value
              )
            }

            sx={{
              minWidth: "180px",

              backgroundColor:
              "#1E293B",

              borderRadius:
              "10px",

              input: {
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
              All
            </MenuItem>

            <MenuItem value="Active">
              Active
            </MenuItem>

            <MenuItem value="Pending">
              Pending
            </MenuItem>

            <MenuItem value="Delayed">
              Delayed
            </MenuItem>

          </TextField>

          <CSVLink
            data={filteredEmployees}
            filename="employees.csv"

            style={{
              textDecoration:
              "none",
            }}
          >

            <Button
              variant="contained"

              sx={{
                backgroundColor:
                "#2563EB",

                height: "56px",
              }}
            >
              Export CSV
            </Button>

          </CSVLink>

        </Box>

        {/* DataGrid */}

        <Box sx={{ height: 500 }}>

          <DataGrid

            rows={
              Array.isArray(
                filteredEmployees
              )

              ? filteredEmployees

              : []
            }

            columns={columns}

            getRowId={(row) =>
              row.id
            }

            pageSizeOptions={[
              5,
              10,
              20,
            ]}

            initialState={{
              pagination: {
                paginationModel: {
                  pageSize: 5,
                },
              },
            }}

            sx={{

              border: "none",

              color: "#fff",

              backgroundColor:
              "#111827",

              "& .MuiDataGrid-columnHeaders":
              {
                backgroundColor:
                "#1E293B",

                color: "#fff",
              },

              "& .MuiDataGrid-cell":
              {
                borderColor:
                "#1E293B",
              },

              "& .MuiDataGrid-footerContainer":
              {
                backgroundColor:
                "#111827",

                color: "#fff",
              },

              "& .MuiTablePagination-root":
              {
                color: "#fff",
              },

              "& .MuiSvgIcon-root":
              {
                color: "#fff",
              },

            }}
          />

        </Box>

      </Paper>

      {/* Add Employee Modal */}

      <AddEmployee
        open={open}
        handleClose={() =>
          setOpen(false)
        }
        refreshEmployees={
          loadEmployees
        }
      />

    </>

  );
};

export default EmployeeTable;
