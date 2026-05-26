import {
  Dialog,
  DialogTitle,
  DialogContent,
  Typography,
  Avatar,
  Box,
  Chip,
} from "@mui/material";

const EmployeeProfileModal = ({
  open,
  handleClose,
  employee,
}: any) => {

  if (!employee) return null;

  return (

    <Dialog
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="sm"
    >

      <DialogTitle>

        Employee Profile

      </DialogTitle>

      <DialogContent>

        <Box
          sx={{
            textAlign: "center",
            py: 2,
          }}
        >

          <Avatar
            sx={{
              width: 100,
              height: 100,
              margin: "auto",
              mb: 2,
              backgroundColor:
              "#2563EB",
            }}
          >
            {employee.employee_name
              ?.charAt(0)}
          </Avatar>

          <Typography
            variant="h5"
            fontWeight="bold"
          >
            {employee.employee_name}
          </Typography>

          <Typography sx={{ mt: 1 }}>
            {employee.role}
          </Typography>

          <Chip
            label={employee.department}

            sx={{
              mt: 2,
            }}
          />

          <Typography sx={{ mt: 2 }}>

            Permission:
            {" "}
            {employee.permission_role}

          </Typography>

          <Typography sx={{ mt: 1 }}>

            Status:
            {" "}
            {employee.status}

          </Typography>

        </Box>

      </DialogContent>

    </Dialog>

  );
};

export default EmployeeProfileModal;