import { Alert, Typography } from "@mui/material";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";

interface ErrorStateProps {
  title: string;
  message: string;
}

export const ErrorState = ({ title, message }: ErrorStateProps) => (
  <Alert severity="error" icon={<ErrorOutlineIcon />}>
    <Typography variant="h6">{title}</Typography>
    <Typography variant="body2">{message}</Typography>
  </Alert>
);
