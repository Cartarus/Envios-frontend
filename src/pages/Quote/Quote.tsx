import { useState } from "react";
import {
  Box,
  Typography,
  Grid,
  Paper,
  TextField,
  Container,
  MenuItem,
} from "@mui/material";
import { PrimaryButton } from "@/components/atoms/PrimaryButton/PrimaryButton";
import { Title } from "@/components/atoms/Title/Title";
import { useGetLocationsQuery } from "@/store/api/locationsApi";
import { useGetRateMutation, type RateResponse } from "@/store/api/quoteApi";

interface QuoteFormData {
  origin: string;
  destination: string;
  weight: number | "";
  height: number | "";
  width: number | "";
  length: number | "";
}

export const Quote = () => {
  const { data: locations } = useGetLocationsQuery();
  const [getRate, { isError, error }] = useGetRateMutation();
  const [quoteResult, setQuoteResult] = useState<RateResponse | null>(null);

  const [formData, setFormData] = useState<QuoteFormData>({
    origin: "",
    destination: "",
    weight: "",
    height: "",
    width: "",
    length: "",
  });

  const getLocationName = (code: string) => {
    return locations?.locations.find(loc => loc.code === code)?.name || code;
  };

  const handleChange =
    (field: keyof QuoteFormData) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value =
        field === "origin" || field === "destination"
          ? e.target.value
          : e.target.value === ""
          ? ""
          : Number(e.target.value);
      setFormData((prev) => ({
        ...prev,
        [field]: value,
      }));
    };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Datos del formulario:", formData);

    const rateRequest = {
      origin: formData.origin,
      destination: formData.destination,
      weight: typeof formData.weight === "number" ? formData.weight : 0,
      height: typeof formData.height === "number" ? formData.height : 0,
      width: typeof formData.width === "number" ? formData.width : 0,
      length: typeof formData.length === "number" ? formData.length : 0,
    };

    const result = await getRate(rateRequest);
    if (!result.data?.success ) {
    setQuoteResult(null);
      return;
    }
    if (result.data) {
      setQuoteResult(result.data);
    }
  };

  return (
    <Container sx={{ mt: 8 }}>
      <Title>Cotizar Envío</Title>

      <Grid container spacing={3}>
        {/* {Forulario cotizacion} */}
        <Grid size={{ md: 12, lg: 8 }} sx={{ display: "flex" }}>
          <Paper elevation={2} sx={{ p: 3, borderRadius: 2, flex: 1 }}>
            <Typography variant="h6" mb={3}>
              Datos del Envío
            </Typography>

            <Box component="form" onSubmit={handleSubmit}>
              <Grid container spacing={2}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    select
                    label="Ciudad de Origen"
                    value={formData.origin}
                    onChange={handleChange("origin")}
                    required
                  >
                    {locations?.locations.map((location) => (
                      <MenuItem key={location.id} value={location.code}>
                        {location.name}
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    select
                    label="Ciudad de Destino"
                    value={formData.destination}
                    onChange={handleChange("destination")}
                    required
                  >
                    {locations?.locations.map((location) => (
                      <MenuItem key={location.id} value={location.code}>
                        {location.name}
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    type="number"
                    label="Peso (kg)"
                    value={formData.weight}
                    onChange={handleChange("weight")}
                    required
                    sx={{
                      "& input[type=number]": {
                        MozAppearance: "textfield",
                      },
                      "& input[type=number]::-webkit-outer-spin-button": {
                        WebkitAppearance: "none",
                        margin: 0,
                      },
                      "& input[type=number]::-webkit-inner-spin-button": {
                        WebkitAppearance: "none",
                        margin: 0,
                      },
                    }}
                  />
                </Grid>

                <Grid size={{ xs: 12 }}>
                  <Typography variant="subtitle2" color="text.secondary" mb={1}>
                    Dimensiones del Paquete (cm)
                  </Typography>
                </Grid>

                <Grid size={{ xs: 4 }}>
                  <TextField
                    fullWidth
                    type="number"
                    label="Largo"
                    value={formData.length}
                    onChange={handleChange("length")}
                    required
                    sx={{
                      "& input[type=number]": {
                        MozAppearance: "textfield",
                      },
                      "& input[type=number]::-webkit-outer-spin-button": {
                        WebkitAppearance: "none",
                        margin: 0,
                      },
                      "& input[type=number]::-webkit-inner-spin-button": {
                        WebkitAppearance: "none",
                        margin: 0,
                      },
                    }}
                  />
                </Grid>

                <Grid size={{ xs: 4 }}>
                  <TextField
                    fullWidth
                    type="number"
                    label="Ancho"
                    value={formData.width}
                    onChange={handleChange("width")}
                    required
                    sx={{
                      "& input[type=number]": {
                        MozAppearance: "textfield",
                      },
                      "& input[type=number]::-webkit-outer-spin-button": {
                        WebkitAppearance: "none",
                        margin: 0,
                      },
                      "& input[type=number]::-webkit-inner-spin-button": {
                        WebkitAppearance: "none",
                        margin: 0,
                      },
                    }}
                  />
                </Grid>

                <Grid size={{ xs: 4 }}>
                  <TextField
                    fullWidth
                    type="number"
                    label="Alto"
                    value={formData.height}
                    onChange={handleChange("height")}
                    required
                    sx={{
                      "& input[type=number]": {
                        MozAppearance: "textfield",
                      },
                      "& input[type=number]::-webkit-outer-spin-button": {
                        WebkitAppearance: "none",
                        margin: 0,
                      },
                      "& input[type=number]::-webkit-inner-spin-button": {
                        WebkitAppearance: "none",
                        margin: 0,
                      },
                    }}
                  />
                </Grid>
              </Grid>

              <PrimaryButton type="submit">Cotizar Envío</PrimaryButton>

              {isError && error && (
                <Box color="error.main" textAlign="center">
                  {error.toString()}
                </Box>
              )}
            </Box>
          </Paper>
        </Grid>
        {/* {Resumen cotizacion y creacion de envio} */}
        <Grid size={{ md: 12, lg: 4 }} sx={{ display: "flex" }}>
          <Paper elevation={2} sx={{ p: 3, borderRadius: 2, flex: 1 }}>
            {!quoteResult ? (
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  minHeight: 200,
                  color: "text.secondary",
                }}
              >
                <Typography variant="body1" textAlign="center">
                  Complete el formulario y presione "Cotizar Envío" para ver el
                  resultado
                </Typography>
              </Box>
            ) : (
              <Box display="flex" flexDirection="column" gap={1}>
                <Typography variant="h6" color="primary" textAlign="center">
                  Resumen de la Cotización
                </Typography>

                <Box display="flex" flexDirection="column" gap={1.5} mt={2}>
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Origen
                    </Typography>
                    <Typography variant="body1">
                      {getLocationName(quoteResult.quote.origin)}
                    </Typography>
                  </Box>

                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Destino
                    </Typography>
                    <Typography variant="body1">
                      {getLocationName(quoteResult.quote.destination)}
                    </Typography>
                  </Box>

                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Peso
                    </Typography>
                    <Typography variant="body1">
                      {quoteResult.quote.weightUsed} kg
                    </Typography>
                  </Box>
                </Box>

                <Box 
                  sx={{ 
                    p: 1, 
                    bgcolor: 'primary.main', 
                    borderRadius: 1,
                    textAlign: 'center'
                  }}
                >
                  <Typography variant="body2" color="white" gutterBottom>
                    Precio Total
                  </Typography>
                  <Typography variant="h4" color="white" fontWeight="bold">
                    {quoteResult.quote.price}
                  </Typography>
                </Box>

                <PrimaryButton  sx={{ mt: 1, bgcolor: '#F05A28' }}>
                  Crear Envío
                </PrimaryButton>
              </Box>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};
