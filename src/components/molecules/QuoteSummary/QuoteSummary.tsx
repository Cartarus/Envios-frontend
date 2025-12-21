import { Box, Typography } from "@mui/material";
import { PrimaryButton } from "@/components/atoms/PrimaryButton/PrimaryButton";
import { PriceBox } from "@/components/atoms/PriceBox/PriceBox";
import type { QuoteFormData } from "@/components/organism/QuoteContainer/QuoteContainer";
import { useNavigate } from "react-router";
import { AppModal } from "@/components/atoms/AppModal/AppModal";
import { useCreateShipmentMutation } from "@/store/api/shipmentApi";
import { useState } from "react";

interface Props {
  quote: {
    origin: string;
    destination: string;
    weightUsed: number;
    price: string;
  };
  getLocationName: (code: string) => string;
  formData: QuoteFormData;
  getLoationId: (code: string) => string;
}

export const QuoteSummary = ({
  quote,
  getLocationName,
  formData,
  getLoationId,
}: Props) => {
  const navigate = useNavigate();
  const [createShipment, { error, isError, reset }] = useCreateShipmentMutation();
  const [showMessageSuccess, setShowMessageSuccess] = useState(false);

  const handleCreateShipment = async () => {
    const originId = getLoationId(quote.origin);
    const destinationId = getLoationId(quote.destination);
    const result = await createShipment({
      originId,
      destinationId,
      weight: Number(formData.weight),
      height: Number(formData.height),
      width: Number(formData.width),
      length: Number(formData.length),
      price: Number(quote.price),
    }).unwrap();
    if (result.success) {
      setShowMessageSuccess(true);
      setTimeout(() => {
        navigate("/shippings");
      }, 2000);
    }
  };
  return (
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

      <PrimaryButton sx={{ bgcolor: "#F05A28" }} onClick={handleCreateShipment}>
        Crear Envío
      </PrimaryButton>

      <AppModal
        open={showMessageSuccess}
        onClose={() => setShowMessageSuccess(false)}
        message="¡Envío creado exitosamente!"
        isSuccess={true}
      />

      <AppModal
        open={isError}
        onClose={() => reset()}
        message={
          error 
            ? error.toString()
            : "Error al crear el envío. Inténtalo de nuevo."
        }
        isSuccess={false}
      />
    </Box>
  );
};
