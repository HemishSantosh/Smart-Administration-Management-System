import {
  Box,
  Typography,
  Paper,
  Avatar,
  Collapse,
  IconButton,
  Button,
  Stack,
} from "@mui/material";

import {
  ExpandMore,
  ChevronRight,
  Edit,
  Delete,
} from "@mui/icons-material";

import {
  useState,
} from "react";

import axios from "axios";

import EditHierarchyEmployee
from "./EditHierarchyEmployee";

const HierarchyTree = ({
  employee,
  employees,
  refreshHierarchy,
}: any) => {

  const [open, setOpen] =
    useState(true);

  const [editOpen, setEditOpen] =
    useState(false);

  const childEmployees =
    employees.filter(
      (emp: any) =>
      emp.manager_id ===
      employee.id
    );

  const handleDelete =
    async () => {

      const confirmDelete =
        window.confirm(
          "Delete employee?"
        );

      if(!confirmDelete) return;

      try {

        await axios.delete(

          `http://localhost/sams-backend/api/deleteHierarchyEmployee.php?id=${employee.id}`

        );

        refreshHierarchy();

      } catch (error) {

        console.log(error);

      }

    };

  return (

    <Box
      sx={{
        ml: 4,
        mt: 2,
        position: "relative",
      }}
    >

      {/* Vertical Connector Line */}

      <Box
        sx={{
          position: "absolute",
          left: "-18px",
          top: 0,
          bottom: 0,
          width: "2px",
          backgroundColor:
          "#334155",
        }}
      />

      {/* Employee Card */}

      <Paper
        sx={{

          backgroundColor:
          "#111827",

          color: "#fff",

          padding: 2,

          borderRadius:
          "20px",

          display: "flex",

          alignItems: "center",

          justifyContent:
          "space-between",

          gap: 2,

          width: "420px",

          border:
          "1px solid #1E293B",

          transition: "0.3s",

          "&:hover": {

            transform:
            "translateY(-4px)",

            boxShadow:
            "0px 0px 18px rgba(37,99,235,0.25)",
          },

        }}
      >

        {/* Left Side */}

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
          }}
        >

          {/* Expand Button */}

          {childEmployees.length > 0 && (

            <IconButton
              onClick={() =>
                setOpen(!open)
              }

              sx={{
                color: "#fff",
              }}
            >

              {open

                ?

                <ExpandMore />

                :

                <ChevronRight />

              }

            </IconButton>

          )}

          {/* Avatar */}

          <Avatar
            sx={{
              backgroundColor:
              "#2563EB",

              width: 55,
              height: 55,
            }}
          >
            {
              employee
              .employee_name
              ?.charAt(0)
            }
          </Avatar>

          {/* Details */}

          <Box>

            <Typography
              fontWeight="bold"
              fontSize="18px"
            >
              {
                employee
                .employee_name
              }
            </Typography>

            <Typography
              variant="body2"
              sx={{
                color: "#CBD5E1",
              }}
            >
              {employee.role}
            </Typography>

            <Typography
              variant="caption"
              sx={{
                color: "#94A3B8",
              }}
            >
              {
                employee.department
              }
            </Typography>

          </Box>

        </Box>

        {/* Right Side Actions */}

        <Stack
          direction="row"
          spacing={1}
        >

          <Button
            size="small"
            startIcon={<Edit />}

            onClick={() =>
              setEditOpen(true)
            }

            sx={{
              color: "#60A5FA",
            }}
          >
            Edit
          </Button>

          <Button
            size="small"
            startIcon={<Delete />}

            onClick={handleDelete}

            sx={{
              color: "#EF4444",
            }}
          >
            Delete
          </Button>

        </Stack>

      </Paper>

      {/* Child Employees */}

      <Collapse in={open}>

        <Box
          sx={{
            borderLeft:
            "2px dashed #334155",

            ml: 4,

            pl: 4,

            mt: 2,
          }}
        >

          {childEmployees.map(
            (child: any) => (

            <HierarchyTree
              key={child.id}
              employee={child}
              employees={employees}
              refreshHierarchy={
                refreshHierarchy
              }
            />

          ))}

        </Box>

      </Collapse>

      {/* Edit Modal */}

      <EditHierarchyEmployee

        open={editOpen}

        handleClose={() =>
          setEditOpen(false)
        }

        employee={employee}

        refreshHierarchy={
          refreshHierarchy
        }

      />

    </Box>

  );
};

export default HierarchyTree;