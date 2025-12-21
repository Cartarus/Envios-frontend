import { Box, Typography } from "@mui/material";
import { PrimaryButton } from "@/components/atoms/PrimaryButton/PrimaryButton";
import { PriceBox } from "@/components/atoms/PriceBox/PriceBox";

interface Props {
  quote: {
    origin: string;
    destination: string;
    weightUsed: number;
    price: string;
  };
  getLocationName: (code: string) => string;
}

export const QuoteSummary = ({ quote, getLocationName }: Props) => (
  <Box 
    display="flex" 
    flexDirection="column" 
    height="100%" 
    justifyContent="space-between"
  >
    <Typography variant="h6" textAlign="center" color="primary">
      Resumen de la Cotización
    </Typography>

    <Box>
      <Typography variant="caption">Origen</Typography>
      <Typography>{getLocationName(quote.origin)}</Typography>
    </Box>

    <Box>
      <Typography variant="caption">Destino</Typography>
      <Typography>{getLocationName(quote.destination)}</Typography>
    </Box>

    <Box>
      <Typography variant="caption">Peso</Typography>
      <Typography>{quote.weightUsed} kg</Typography>
    </Box>

    <PriceBox price={quote.price} />

    <PrimaryButton sx={{ bgcolor: "#F05A28" }}>
      Crear Envío
    </PrimaryButton>
  </Box>
);
