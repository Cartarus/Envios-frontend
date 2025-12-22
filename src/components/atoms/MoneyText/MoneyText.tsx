import { Typography } from "@mui/material";

export const MoneyText = ({ value }: { value: string }) => (
  <Typography component="span" variant="body1" fontWeight={600} color="success.main">
    ${parseInt(value).toLocaleString("es-CO")}
  </Typography>
);
