import { Box, Typography } from "@mui/material";

export const ShipmentsHeader = () => (
  <Box sx={{ mb: 4 }}>
    <Typography variant="h4" fontWeight="bold" gutterBottom>
      Mis Envíos
    </Typography>
    <Typography variant="body1" color="text.secondary">
      Gestiona y consulta el estado de todos tus envíos
    </Typography>
  </Box>
);
