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

const AddProjectModal = ({
  open,
  handleClose,
  refreshProjects,
}: any) => {

  const [formData, setFormData] =
    useState({

      project_name: "",

      description: "",

      status: "Active",

      priority: "Medium",

      deadline: "",

      progress: "",

      team_lead: "",

      budget: "",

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

            "http://localhost/sams-backend/api/addProject.php",

            formData

          );

        if(response.data.success){

          alert(
            "Project Added"
          );

          refreshProjects();

          handleClose();

        }

      } catch (error) {

        console.log(error);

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
        Add Project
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
            label="Project Name"
            name="project_name"
            value={
              formData.project_name
            }
            onChange={handleChange}
            fullWidth
          />

          <TextField
            label="Team Lead"
            name="team_lead"
            value={
              formData.team_lead
            }
            onChange={handleChange}
            fullWidth
          />

          <TextField
            label="Description"
            name="description"
            value={
              formData.description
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

            <MenuItem value="Completed">
              Completed
            </MenuItem>

          </TextField>

          <TextField
            select
            label="Priority"
            name="priority"
            value={
              formData.priority
            }
            onChange={handleChange}
            fullWidth
          >

            <MenuItem value="Low">
              Low
            </MenuItem>

            <MenuItem value="Medium">
              Medium
            </MenuItem>

            <MenuItem value="High">
              High
            </MenuItem>

            <MenuItem value="Critical">
              Critical
            </MenuItem>

          </TextField>

          <TextField
            type="date"
            name="deadline"
            value={
              formData.deadline
            }
            onChange={handleChange}
            fullWidth
          />

          <TextField
            label="Progress %"
            name="progress"
            value={
              formData.progress
            }
            onChange={handleChange}
            fullWidth
          />

          <TextField
            label="Budget"
            name="budget"
            value={
              formData.budget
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
          }}

          onClick={handleSubmit}
        >
          Add Project
        </Button>

      </DialogContent>

    </Dialog>

  );
};

export default AddProjectModal;