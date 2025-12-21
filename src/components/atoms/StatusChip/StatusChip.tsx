import { Chip } from "@mui/material";

export const StatusChip = ({ status }: { status: string }) => (
  <Chip label={status} color="warning" size="small" sx={{ fontWeight: "bold" }} />
);
