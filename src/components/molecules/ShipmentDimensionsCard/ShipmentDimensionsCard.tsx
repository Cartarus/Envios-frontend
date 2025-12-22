import { Card, CardContent, Box, Typography } from "@mui/material";
import { SectionTitle } from "@/components/atoms/SectionTitle/SectionTitle";

interface ShipmentDimensionsCardProps {
  shipment: {
    weight: number;
    height: number;
    width: number;
    length: number;
  };
}
export const ShipmentDimensionsCard = ({ shipment }: ShipmentDimensionsCardProps) => (
  <Card variant="outlined">
    <CardContent>
      <SectionTitle>Dimensiones y Peso</SectionTitle>

      <Box display="flex" flexDirection="column" gap={2} mt={2}>
        <Dimension label="Peso" value={`${shipment.weight} kg`} />
        <Dimension label="Alto" value={`${shipment.height} cm`} />
        <Dimension label="Ancho" value={`${shipment.width} cm`} />
        <Dimension label="Largo" value={`${shipment.length} cm`} />
      </Box>
    </CardContent>
  </Card>
);

const Dimension = ({ label, value }: { label: string; value: React.ReactNode }) => (
  <Box>
    <Typography variant="body2" color="text.secondary">
      {label}
    </Typography>
    <Typography variant="body1">{value}</Typography>
  </Box>
);
