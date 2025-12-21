// organisms/QuoteContainer.tsx
import { useState } from "react";
import { Grid, Paper, Typography } from "@mui/material";
import { useGetLocationsQuery } from "@/store/api/locationsApi";
import { useGetRateMutation, type RateResponse } from "@/store/api/quoteApi";
import { QuoteForm } from "@/components/molecules/QuoteForm/QuoteForm";
import { EmptyQuoteState } from "@/components/atoms/EmptyQuoteState/EmptyQuoteState";
import { QuoteSummary } from "@/components/molecules/QuoteSummary/QuoteSummary";

export interface QuoteFormData {
  origin: string;
  destination: string;
  weight: number | "";
  height: number | "";
  width: number | "";
  length: number | "";
}

export const QuoteContainer = () => {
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

  const getLocationName = (code: string) =>
    locations?.locations.find((l) => l.code === code)?.name || code;

  const getLoationId = (code: string) =>
    locations?.locations.find((l) => l.code === code)?.id || code;  

  const handleChange = (field: string, value: string | number | "") => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const result = await getRate({
      origin: formData.origin,
      destination: formData.destination,
      weight: Number(formData.weight),
      height: Number(formData.height),
      width: Number(formData.width),
      length: Number(formData.length),
    });

    if (result.data?.success) {
      setQuoteResult(result.data);
    } else {
      setQuoteResult(null);
    }
  };

  return (
    <Grid container spacing={3}>
      <Grid size={{ md: 12, lg: 8 }}>
        <Paper sx={{ p: 3, height: '100%' }}>
          <Typography variant="h6" mb={3}>
            Datos del Envío
          </Typography>

          <QuoteForm
            formData={formData}
            locations={locations?.locations || []}
            onChange={handleChange}
            onSubmit={handleSubmit}
            isError={isError}
            error={error as string | null}
          />
        </Paper>
      </Grid>

      <Grid size={{ md: 12, lg: 4 }}>
        <Paper sx={{ p: 3, height: '100%' }}>
          {!quoteResult ? (
            <EmptyQuoteState />
          ) : (
            <QuoteSummary
              formData={formData}
              quote={quoteResult.quote}
              getLocationName={getLocationName}
              getLoationId={getLoationId}
            />
          )}
        </Paper>
      </Grid>
    </Grid>
  );
};
