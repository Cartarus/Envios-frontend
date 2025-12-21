import { Container } from "@mui/material";
import { useGetShipmentsQuery } from "@/store/api/shipmentApi";
import { LoadingState } from "@/components/atoms/LoadingState/LoadingState";
import { ErrorState } from "@/components/atoms/ErrorState/ErrorState";
import { ShipmentsHeader } from "@/components/molecules/ShipmentsHeader/ShipmentsHeader";
import { ShipmentsTable } from "@/components/molecules/ShipmentsTable/ShipmentsTable";
import { EmptyShipmentsState } from "@/components/atoms/EmptyShipmentsState/EmptyShipmentsState";

export const ShipmentsContainer = () => {
  const { data, isLoading, error } = useGetShipmentsQuery();

  if (isLoading) {
    return <LoadingState text="Cargando envíos..." />;
  }

  if (error) {
    return (
      <Container sx={{ py: 4 }}>
        <ErrorState
          title="Error al cargar los envíos"
          message="Por favor, intenta nuevamente más tarde."
        />
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <ShipmentsHeader />

      {data?.shipments?.length ? (
        <ShipmentsTable
          shipments={data.shipments}
          onView={(id: string) => alert(`Ver detalles ${id}`)}
        />
      ) : (
        <EmptyShipmentsState />
      )}
    </Container>
  );
};
