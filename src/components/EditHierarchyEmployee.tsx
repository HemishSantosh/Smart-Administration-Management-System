import {
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  Button,
  Box,
} from "@mui/material";

import {
  useEffect,
  useState,
} from "react";

import axios from "axios";

const EditHierarchyEmployee = ({
  open,
  handleClose,
  employee,
  refreshHierarchy,
}: any) => {

  const [formData, setFormData] =
    useState<any>({});

  useEffect(() => {

    if(employee){

      setFormData(employee);

    }

  }, [employee]);

  const handleChange =
    (e: any) => {

      setFormData({

        ...formData,

        [e.target.name]:
        e.target.value,

      });

    };

  const handleUpdate =
    async () => {

      try {

        await axios.post(

          "http://localhost/sams-backend/api/updateHierarchyEmployee.php",

          formData

        );

        refreshHierarchy();

        handleClose();

      } catch (error) {

        console.log(error);

      }

    };

  return (

    <Dialog
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="sm"
    >

      <DialogTitle>
        Edit Employee
      </DialogTitle>

      <DialogContent>

        <Box
          sx={{
            display: "grid",
            gap: 2,
            mt: 2,
          }}
        >

          <TextField
            label="Employee Name"
            name="employee_name"
            value={
              formData.employee_name || ""
            }
            onChange={handleChange}
          />

          <TextField
            label="Role"
            name="role"
            value={
              formData.role || ""
            }
            onChange={handleChange}
          />

          <TextField
            label="Department"
            name="department"
            value={
              formData.department || ""
            }
            onChange={handleChange}
          />

          <TextField
            label="Status"
            name="status"
            value={
              formData.status || ""
            }
            onChange={handleChange}
          />

          <Button
            variant="contained"
            onClick={handleUpdate}
            sx={{
              backgroundColor:
              "#2563EB",
            }}
          >
            Update Employee
          </Button>

        </Box>

      </DialogContent>

    </Dialog>

  );
};

export default EditHierarchyEmployee;