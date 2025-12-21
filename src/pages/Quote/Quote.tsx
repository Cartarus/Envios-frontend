// pages/QuotePage.tsx
import { Container } from "@mui/material";
import { Title } from "@/components/atoms/Title/Title";
import { QuoteContainer } from "@/components/organism/QuoteContainer/QuoteContainer";

export const Quote = () => (
  <Container sx={{ mt: 8 }}>
    <Title>Cotizar Envío</Title>
    <QuoteContainer />
  </Container>
);
