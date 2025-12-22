// atoms/StatusChip/StatusChip.tsx
import { Chip } from "@mui/material";

interface Props {
  status: string;
}

export const StatusChip = ({ status }: Props) => {
  const color =
    status === "Entregado"
      ? "success"
      : status === "En tránsito"
      ? "warning"
      : "default";

  return <Chip label={status} color={color} size="small" />;
};
