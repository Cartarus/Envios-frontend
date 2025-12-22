import { useParams, useNavigate } from "react-router-dom";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Divider,
  Button,
  Grid,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";

import { useGetShipmentByIdQuery } from "@/store/api/shipmentApi";
import { LoadingState } from "@/components/atoms/LoadingState/LoadingState";
import { ErrorState } from "@/components/atoms/ErrorState/ErrorState";

import { ShipmentInfoCard } from "@/components/molecules/ShipmentInfoCard/ShipmentInfoCard";
import { ShipmentDimensionsCard } from "@/components/molecules/ShipmentDimensionsCard/ShipmentDimensionsCard";
import { ShipmentTrackingCard } from "@/components/organism/ShipmentTrackingCard/ShipmentTrackingCard";

export const ShippingDetail = () => {
  const { idShipping } = useParams<{ idShipping: string }>();
  const navigate = useNavigate();

  const { data, isLoading, error } = useGetShipmentByIdQuery(
    idShipping ?? "",
    {
      pollingInterval: 5000, 
      skipPollingIfUnfocused: true, 
    }
  );

  if (isLoading) {
    return <LoadingState text="Cargando información del envío..." />;
  }

  if (error || !data?.shipment) {
    return (
      <ErrorState
        title="Error al cargar el envío"
        message="Por favor, intenta nuevamente más tarde."
      />
    );
  }

  const { shipment, trackingHistory } = data;

  return (
    <Box sx={{ maxWidth: 1200, mx: "auto", p: 3 }}>
      {/* Back button */}
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate("/shippings")}
        sx={{ mb: 3 }}
      >
        Volver a envíos
      </Button>

      <Card elevation={3}>
        <CardContent>
          {/* Header */}
          <Box display="flex" alignItems="center" gap={2} mb={3}>
            <LocalShippingIcon fontSize="large" color="primary" />
            <Box>
              <Typography variant="h4" fontWeight="bold">
                Detalle del Envío
              </Typography>
              <Typography variant="body2" color="text.secondary">
                ID: {shipment.id}
              </Typography>
            </Box>
          </Box>

          <Divider sx={{ my: 3 }} />

          {/* Content */}
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 6 }}>
              <ShipmentInfoCard shipment={shipment} />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <ShipmentDimensionsCard shipment={shipment} />
            </Grid>
            

            <Grid size={{ xs: 12 }}>
              <ShipmentTrackingCard history={trackingHistory} />
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Box>
  );
};
