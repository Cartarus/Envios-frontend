import { useState } from "react";
import {
  Box,
  Typography,
  Grid,
  Paper,
  TextField,
  Container,
  ListItem,
} from "@mui/material";
import { PrimaryButton } from "@/components/atoms/PrimaryButton/PrimaryButton";
import { Title } from "@/components/atoms/Title/Title";

interface QuoteFormData {
  originCity: string;
  destinationCity: string;
  weight: string;
  height: string;
  width: string;
  length: string;
}

export const Quote = () => {
  const [formData, setFormData] = useState<QuoteFormData>({
    originCity: "",
    destinationCity: "",
    weight: "",
    height: "",
    width: "",
    length: "",
  });

  const handleChange = (field: keyof QuoteFormData) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: e.target.value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Datos del formulario:", formData);
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 8 }}>
      <Title>Cotizar Envío</Title>

      <Grid container spacing={3}>
        <Grid >   
          <Paper elevation={2} sx={{ p: 3, borderRadius: 2 }}>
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
                    value={formData.originCity}
                    onChange={handleChange("originCity")}
                    required
                  >
                    <ListItem value="city1">Ciudad 1</ListItem>
                    <ListItem value="city2">Ciudad 2</ListItem>
                    <ListItem value="city3">Ciudad 3</ListItem>
                    
                  </TextField>
                </Grid>

                <Grid size={{xs:12, sm:6}}>
                  <TextField
                    fullWidth
                    select
                    label="Ciudad de Destino"
                    value={formData.destinationCity}
                    onChange={handleChange("destinationCity")}
                    required
                  >
                    <ListItem value="city1">Ciudad 1</ListItem>
                    <ListItem value="city2">Ciudad 2</ListItem>
                    <ListItem value="city3">Ciudad 3</ListItem>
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
                  />
                </Grid>
              </Grid>

              <PrimaryButton type="submit">Cotizar Envío</PrimaryButton>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};
