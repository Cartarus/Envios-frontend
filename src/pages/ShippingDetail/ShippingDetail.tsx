import { useGetShipmentByIdQuery } from "@/store/api/shipmentApi";
import { useParams, useNavigate } from "react-router-dom";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Divider,
  Button,
  Stepper,
  Step,
  StepLabel,
  StepContent,
  Chip,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import { LoadingState } from "@/components/atoms/LoadingState/LoadingState";
import { ErrorState } from "@/components/atoms/ErrorState/ErrorState";
import { MoneyText } from "@/components/atoms/MoneyText/MoneyText";

export const ShippingDetail = () => {
  const { idShipping } = useParams<{ idShipping: string }>();
  const navigate = useNavigate();
  const { data, isLoading, error } = useGetShipmentByIdQuery(idShipping || "");

  if (isLoading) {
    return <LoadingState text="Cargando información del envío..." />;
  }

  if (error || !data?.shipment) {
    return <ErrorState title="Error al cargar el envío"
          message="Por favor, intenta nuevamente más tarde." />;
  }

  const { shipment, trackingHistory } = data;

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString("es-CO", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "America/Bogota",
    });
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "en espera":
        return "warning";
      case "en tránsito":
        return "info";
      case "entregado":
        return "success";
      default:
        return "default";
    }
  };

  return (
    <Box sx={{ maxWidth: 1200, margin: "0 auto", padding: 3 }}>
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate("/shippings")}
        sx={{ mb: 3 }}
      >
        Volver a envíos
      </Button>

      <Card elevation={3}>
        <CardContent>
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

          <Grid container spacing={3}>
            <Grid size= {{xs:2, md:6}}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="h6" gutterBottom fontWeight="bold">
                    Información del Envío
                  </Typography>
                  <Box display="flex" flexDirection="column" gap={2} mt={2}>
                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        Origen
                      </Typography>
                      <Typography variant="body1" fontWeight="600">
                        {shipment.origin}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        Destino
                      </Typography>
                      <Typography variant="body1" fontWeight="600">
                        {shipment.destination}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        Fecha de Creación
                      </Typography>
                      <Typography variant="body1">
                        {formatDate(shipment.created_at)}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        Precio
                      </Typography>
                      <MoneyText value={shipment.price} />
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="h6" gutterBottom fontWeight="bold">
                    Dimensiones y Peso
                  </Typography>
                  <Box display="flex" flexDirection="column" gap={2} mt={2}>
                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        Peso
                      </Typography>
                      <Typography variant="body1">{shipment.weight} kg</Typography>
                    </Box>
                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        Alto
                      </Typography>
                      <Typography variant="body1">{shipment.height} cm</Typography>
                    </Box>
                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        Ancho
                      </Typography>
                      <Typography variant="body1">{shipment.width} cm</Typography>
                    </Box>
                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        Largo
                      </Typography>
                      <Typography variant="body1">{shipment.length} cm</Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            <Grid size={{ xs: 12}}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="h6" gutterBottom fontWeight="bold">
                    Historial de Seguimiento
                  </Typography>
                  <Stepper orientation="vertical" sx={{ mt: 3 }}>
                    {trackingHistory.map((item, index) => (
                      <Step key={index} active={true} completed={true}>
                        <StepLabel
                          StepIconComponent={() => (
                            <Box
                              sx={{
                                width: 40,
                                height: 40,
                                borderRadius: "50%",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                bgcolor:
                                  index === trackingHistory.length - 1
                                    ? "primary.main"
                                    : "grey.300",
                                color: "white",
                                fontWeight: "bold",
                              }}
                            >
                              {index + 1}
                            </Box>
                          )}
                        >
                          <Box display="flex" alignItems="center" gap={2}>
                            <Chip
                              label={item.status}
                              color={getStatusColor(item.status)}
                              size="small"
                            />
                            <Typography variant="body2" color="text.secondary">
                              {item.location}
                            </Typography>
                          </Box>
                        </StepLabel>
                        <StepContent>
                          <Typography variant="body2" color="text.secondary">
                            {formatDate(item.created_at)}
                          </Typography>
                        </StepContent>
                      </Step>
                    ))}
                  </Stepper>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Box>
  );
};
