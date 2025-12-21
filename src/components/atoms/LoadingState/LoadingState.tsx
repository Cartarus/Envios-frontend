import { Box, CircularProgress, Typography } from "@mui/material";

export const LoadingState = ({ text }: { text: string }) => (
  <Box
    display="flex"
    justifyContent="center"
    alignItems="center"
    minHeight="80vh"
    flexDirection="column"
    gap={2}
  >
    <CircularProgress size={60} />
    <Typography variant="h6" color="text.secondary">
      {text}
    </Typography>
  </Box>
);
