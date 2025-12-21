import { Box, Typography } from "@mui/material";

export const EmptyQuoteState = () => (
  <Box
    display="flex"
    alignItems="center"
    justifyContent="center"
    height="100%"
    color="text.secondary"
  >
    <Typography textAlign="center">
      Complete el formulario para ver la cotización
    </Typography>
  </Box>
);
