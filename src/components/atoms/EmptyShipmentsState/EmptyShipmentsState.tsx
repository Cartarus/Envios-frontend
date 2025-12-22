import { Card, CardContent, Typography } from "@mui/material";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";

export const EmptyShipmentsState = () => (
  <Card elevation={2} sx={{ textAlign: "center", py: 8 }}>
    <CardContent>
      <LocalShippingIcon sx={{ fontSize: 80, color: "text.disabled", mb: 2 }} />
      <Typography variant="h6" color="text.secondary">
        No tienes envíos registrados
      </Typography>
      <Typography variant="body2" color="text.disabled">
        Tus envíos aparecerán aquí una vez que los registres
      </Typography>
    </CardContent>
  </Card>
);
