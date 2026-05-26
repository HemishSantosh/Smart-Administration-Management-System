import {
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  Button,
  Box,
  MenuItem,
} from "@mui/material";

import {
  useState,
} from "react";

import axios from "axios";

const AddHierarchyEmployee = ({
  open,
  handleClose,
  refreshHierarchy,
}: any) => {

  const [formData, setFormData] =
    useState({

      employee_name: "",

      role: "",

      manager_id: "",

      department: "",

      permission_role: "",

      status: "Active",

      salary: "",

      joining_date: "",

      email: "",

      phone: "",

      location: "",

    });

  const handleChange =
    (e: any) => {

      setFormData({

        ...formData,

        [e.target.name]:
        e.target.value,

      });

    };

  const handleSubmit =
    async () => {

      try {

        const response =
          await axios.post(

            "http://localhost/sams-backend/api/addHierarchyEmployee.php",

            formData

          );

        console.log(
          response.data
        );

        if(response.data.success){

          alert(
            "Employee Added Successfully"
          );

          refreshHierarchy();

          handleClose();

          /* Reset Form */

          setFormData({

            employee_name: "",

            role: "",

            manager_id: "",

            department: "",

            permission_role: "",

            status: "Active",

            salary: "",

            joining_date: "",

            email: "",

            phone: "",

            location: "",

          });

        } else {

          alert(
            response.data.error
          );

        }

      } catch (error) {

        console.log(error);

        alert(
          "Failed to add employee"
        );

      }

    };

  return (

    <Dialog
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="md"
    >

      <DialogTitle>
        Add Team Member
      </DialogTitle>

      <DialogContent>

        <Box
          sx={{
            display: "grid",

            gridTemplateColumns:
            "1fr 1fr",

            gap: 2,

            mt: 2,
          }}
        >

          <TextField
            label="Employee Name"
            name="employee_name"
            value={
              formData.employee_name
            }
            onChange={handleChange}
            fullWidth
          />

          <TextField
            label="Role"
            name="role"
            value={
              formData.role
            }
            onChange={handleChange}
            fullWidth
          />

          <TextField
            label="Manager ID"
            name="manager_id"
            value={
              formData.manager_id
            }
            onChange={handleChange}
            fullWidth
          />

          <TextField
            label="Department"
            name="department"
            value={
              formData.department
            }
            onChange={handleChange}
            fullWidth
          />

          <TextField
            label="Permission Role"
            name="permission_role"
            value={
              formData.permission_role
            }
            onChange={handleChange}
            fullWidth
          />

          <TextField
            select
            label="Status"
            name="status"
            value={
              formData.status
            }
            onChange={handleChange}
            fullWidth
          >

            <MenuItem value="Active">
              Active
            </MenuItem>

            <MenuItem value="Pending">
              Pending
            </MenuItem>

          </TextField>

          <TextField
            label="Salary"
            name="salary"
            value={
              formData.salary
            }
            onChange={handleChange}
            fullWidth
          />

          <TextField
            type="date"
            name="joining_date"
            value={
              formData.joining_date
            }
            onChange={handleChange}
            fullWidth
          />

          <TextField
            label="Email"
            name="email"
            value={
              formData.email
            }
            onChange={handleChange}
            fullWidth
          />

          <TextField
            label="Phone"
            name="phone"
            value={
              formData.phone
            }
            onChange={handleChange}
            fullWidth
          />

          <TextField
            label="Location"
            name="location"
            value={
              formData.location
            }
            onChange={handleChange}
            fullWidth
          />

        </Box>

        <Button
          variant="contained"
          fullWidth

          sx={{
            mt: 3,

            backgroundColor:
            "#2563EB",

            height: "50px",

            fontWeight: "bold",
          }}

          onClick={handleSubmit}
        >
          Add Employee
        </Button>

      </DialogContent>

    </Dialog>

  );
};

export default AddHierarchyEmployee;