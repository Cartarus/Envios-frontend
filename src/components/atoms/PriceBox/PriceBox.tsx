import { Box, Typography } from "@mui/material";

export const PriceBox = ({ price }: { price: string }) => (
  <Box
    sx={{
      p: 1,
      bgcolor: "primary.main",
      borderRadius: 1,
      textAlign: "center",
    }}
  >
    <Typography variant="body2" color="white">
      Precio Total
    </Typography>
    <Typography variant="h4" color="white" fontWeight="bold">
      ${price}
    </Typography>
  </Box>
);
