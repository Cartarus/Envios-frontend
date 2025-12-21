import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableContainer,
  Paper,
} from "@mui/material";
import { ShipmentRow } from "../ShipmentRow/ShipmentRow";

interface Props {
  shipments: Array<{
    id: string;
    origin: string;
    destination: string;
    price: string;
    status: string;
    created_at: string;
  }>;
  onView: (id: string) => void;
}

export const ShipmentsTable = ({ shipments, onView }: Props) => (
  <TableContainer component={Paper} elevation={3} sx={{ borderRadius: 2 }}>
    <Table>
      <TableHead>
        <TableRow sx={{ backgroundColor: "primary.main" }}>
          {[
            "ID del envío",
            "Origen",
            "Destino",
            "Precio",
            "Estado",
            "Fecha",
            "Acciones",
          ].map((head) => (
            <TableCell key={head} sx={{ color: "white", fontWeight: "bold",textAlign:"center" }}>
              {head}
            </TableCell>
          ))}
        </TableRow>
      </TableHead>

      <TableBody>
        {shipments.map((shipment, index: number) => (
          <ShipmentRow
            key={shipment.id}
            shipment={shipment}
            index={index}
            onView={onView}
          />
        ))}
      </TableBody>
    </Table>
  </TableContainer>
);
