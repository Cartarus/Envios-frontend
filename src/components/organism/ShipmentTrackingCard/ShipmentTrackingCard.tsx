import { Card, CardContent } from "@mui/material";
import { SectionTitle } from "@/components/atoms/SectionTitle/SectionTitle";
import { TrackingTimeline } from "@/components/molecules/TrackingTimeline/TrackingTimeline";

interface ShipmentTrackingCardProps {
  history: {
    status: string;
    location: string;
    created_at: string;
  }[];
}
export const ShipmentTrackingCard = ({ history }: ShipmentTrackingCardProps) => (
  <Card variant="outlined">
    <CardContent>
      <SectionTitle>Historial de Seguimiento</SectionTitle>
      <TrackingTimeline history={history} />
    </CardContent>
  </Card>
);
