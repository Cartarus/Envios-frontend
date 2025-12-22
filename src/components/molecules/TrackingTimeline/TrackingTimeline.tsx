// molecules/TrackingTimeline/TrackingTimeline.tsx
import {
  Stepper,
  Step,
  StepLabel,
  StepContent,
  Box,
  Typography,
} from "@mui/material";
import { StatusChip } from "@/components/atoms/StatusChip/StatusChip";

interface TrackingTimelineProps {
  history: {
    status: string;
    location: string;
    created_at: string;
  }[];
}   
export const TrackingTimeline = ({ history }: TrackingTimelineProps) => (
  <Stepper orientation="vertical" sx={{ mt: 3 }}>
    {history.map((item: { status: string; location: string; created_at: string }, index: number) => (
      <Step key={index} active completed>
        <StepLabel>
          <Box display="flex" alignItems="center" gap={2}>
            <StatusChip status={item.status} />
            <Typography variant="body2" color="text.secondary">
              {item.location}
            </Typography>
          </Box>
        </StepLabel>
        <StepContent>
          <Typography variant="body2" color="text.secondary">
            {new Date(item.created_at).toLocaleString("es-CO")}
          </Typography>
        </StepContent>
      </Step>
    ))}
  </Stepper>
);
