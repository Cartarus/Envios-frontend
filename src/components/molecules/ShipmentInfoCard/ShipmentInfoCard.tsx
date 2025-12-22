import { Card, CardContent, Box, Typography } from "@mui/material";
import { MoneyText } from "@/components/atoms/MoneyText/MoneyText";
import { SectionTitle } from "@/components/atoms/SectionTitle/SectionTitle";

interface ShipmentInfoCardProps {
  shipment: {
    origin: string;
    destination: string;
    created_at: string;
    price: string;
  };
}   
export const ShipmentInfoCard = ({ shipment }: ShipmentInfoCardProps) => (
  <Card variant="outlined">
    <CardContent>
      <SectionTitle>Información del Envío</SectionTitle>

      <Box display="flex" flexDirection="column" gap={2} mt={2}>
        <InfoItem label="Origen" value={shipment.origin} />
        <InfoItem label="Destino" value={shipment.destination} />
        <InfoItem
          label="Fecha de creación"
          value={new Date(shipment.created_at).toLocaleString("es-CO")}
        />
        <InfoItem
          label="Precio"
          value={<MoneyText value={shipment.price} />}
        />
      </Box>
    </CardContent>
  </Card>
);

const InfoItem = ({ label, value }: { label: string; value: React.ReactNode }) => (
  <Box>
    <Typography variant="body2" color="text.secondary">
      {label}
    </Typography>
    <Typography variant="body1" fontWeight={600}>
      {value}
    </Typography>
  </Box>
);
