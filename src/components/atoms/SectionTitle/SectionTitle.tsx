import { Typography } from "@mui/material";

export const SectionTitle = ({ children }: { children: string }) => (
  <Typography variant="h6" gutterBottom fontWeight="bold">
    {children}
  </Typography>
);
