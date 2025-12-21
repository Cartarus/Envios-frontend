import { MoneyText } from "@/components/atoms/MoneyText/MoneyText";
import { StatusChip } from "@/components/atoms/StatusChip/StatusChip";
import { TableRow, TableCell, Typography, Chip } from "@mui/material";
import { useNavigate } from "react-router-dom";

interface Props {
  shipment: {
    id: string;
    origin: string;
    destination: string;
    price: string;
    status: string;
    created_at: string;
  };
  index: number;
}

export const ShipmentRow = ({ shipment, index }: Props) => {
  const navigate = useNavigate();
  return (
    <TableRow
      sx={{
        "&:hover": { backgroundColor: "action.hover" },
        backgroundColor:
          index % 2 === 0 ? "background.default" : "background.paper",
      }}
    >
      <TableCell align="center">
        <Typography fontFamily="monospace">{shipment.id}</Typography>
      </TableCell>

      <TableCell align="center">
        <Chip
          label={shipment.origin}
          size="small"
          variant="outlined"
          color="primary"
        />
      </TableCell>

      <TableCell align="center">
        <Chip
          label={shipment.destination}
          size="small"
          variant="outlined"
          color="secondary"
        />
      </TableCell>

      <TableCell align="center">
        <MoneyText value={shipment.price} />
      </TableCell>

      <TableCell align="center">
        <StatusChip status={shipment.status} />
      </TableCell>

      <TableCell align="center">
        <Typography variant="body2">
          {new Date(shipment.created_at).toLocaleDateString("es-CO")}
        </Typography>
      </TableCell>

      <TableCell align="center">
        <Typography
          color="primary"
          sx={{ cursor: "pointer", textDecoration: "underline" }}
          onClick={() => navigate(`/shippings/${shipment.id}`)}
        >
          Ver Detalles
        </Typography>
      </TableCell>
    </TableRow>
  );
};
