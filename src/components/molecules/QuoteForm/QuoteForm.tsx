import { Box, Grid, Typography } from "@mui/material";
import { PrimaryButton } from "@/components/atoms/PrimaryButton/PrimaryButton";
import { LocationSelect } from "@/components/atoms/LocationSelect/LocationSelect";
import { DimensionField } from "@/components/atoms/DimensionField/DimensionField";

interface Props {
  formData: {
    origin: string;
    destination: string;
    weight: number | "";
    length: number | "";
    width: number | "";
    height: number | "";
  };
  locations: { id: string; code: string; name: string }[];
  onChange: (field: string, value: string | number | "") => void;
  onSubmit: (e: React.FormEvent) => void;
  isError: boolean;
  error: string | null;
}

export const QuoteForm = ({
  formData,
  locations,
  onChange,
  onSubmit,
  isError,
  error,
}: Props) => (
  <Box component="form" onSubmit={onSubmit}>
    <Grid container spacing={2}>
      <Grid size={{ xs: 12, sm: 6 }}>
        <LocationSelect
          label="Ciudad de Origen"
          value={formData.origin}
          options={locations}
          onChange={(v) => onChange("origin", v)}
        />
      </Grid>

      <Grid size={{ xs: 12, sm: 6 }}>
        <LocationSelect
          label="Ciudad de Destino"
          value={formData.destination}
          options={locations}
          onChange={(v) => onChange("destination", v)}
        />
      </Grid>

      <Grid size={{ xs: 12, sm: 6 }}>
        <DimensionField
          label="Peso (kg)"
          value={formData.weight}
          onChange={(v) => onChange("weight", v)}
        />
      </Grid>

      <Grid size={{ xs: 12 }}>
        <Typography variant="subtitle2">Dimensiones (cm)</Typography>
      </Grid>

      <Grid size={{ xs: 4 }}>
        <DimensionField
          label="Largo"
          value={formData.length}
          onChange={(v) => onChange("length", v)}
        />
      </Grid>

      <Grid size={{ xs: 4 }}>
        <DimensionField
          label="Ancho"
          value={formData.width}
          onChange={(v) => onChange("width", v)}
        />
      </Grid>

      <Grid size={4}>
        <DimensionField
          label="Alto"
          value={formData.height}
          onChange={(v) => onChange("height", v)}
        />
      </Grid>
    </Grid>

    <PrimaryButton type="submit" sx={{ mt: 3 }}>
      Cotizar Envío
    </PrimaryButton>

    {isError && error && (
      <Box color="error.main" textAlign="center">
        {error.toString()}
      </Box>
    )}
  </Box>
);
