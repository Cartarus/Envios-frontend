import { useGetShipmentsQuery } from "@/store/api/shipmentApi";
import {
  Box,
  CircularProgress,
  Container,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Alert,
  Card,
  CardContent,
} from '@mui/material';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';

export const Shippings = () => {
  const { data, isLoading, error } = useGetShipmentsQuery();

  if (isLoading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="80vh"
        flexDirection="column"
        gap={2}
      >
        <CircularProgress size={60} />
        <Typography variant="h6" color="text.secondary">
          Cargando envíos...
        </Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="error" icon={<ErrorOutlineIcon />}>
          <Typography variant="h6">Error al cargar los envíos</Typography>
          <Typography variant="body2">
            Por favor, intenta nuevamente más tarde.
          </Typography>
        </Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" fontWeight="bold" gutterBottom>
          Mis Envíos
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Gestiona y consulta el estado de todos tus envíos
        </Typography>
      </Box>

      {data?.shipments && data.shipments.length > 0 ? (
        <TableContainer component={Paper} elevation={3} sx={{ borderRadius: 2 }}>
          <Table sx={{ minWidth: 650 }}>
            <TableHead>
              <TableRow sx={{ backgroundColor: 'primary.main' }}>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>ID</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Origen</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Destino</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }} align="right">Precio</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }} align="center">Estado</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Fecha</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Acciones</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data.shipments.map((shipment, index) => (
                <TableRow
                  key={shipment.id}
                  sx={{
                    '&:hover': { backgroundColor: 'action.hover' },
                    backgroundColor: index % 2 === 0 ? 'background.default' : 'background.paper',
                  }}
                >
                  <TableCell>
                    <Typography variant="body2" fontFamily="monospace">
                      {shipment.id.substring(0, 8)}...
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={shipment.origin}
                      size="small"
                      color="primary"
                      variant="outlined"
                    />
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={shipment.destination}
                      size="small"
                      color="secondary"
                      variant="outlined"
                    />
                  </TableCell>
                  <TableCell align="right">
                    <Typography variant="body1" fontWeight="600" color="success.main">
                      ${parseInt(shipment.price).toLocaleString('es-CO')}
                    </Typography>
                  </TableCell>
                  <TableCell align="center">
                    <Chip
                      label={shipment.status}
                      color="warning"
                      size="small"
                      sx={{ fontWeight: 'bold' }}
                    />
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" color="text.secondary">
                      {new Date(shipment.created_at).toLocaleDateString('es-CO', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </Typography>
                    <Typography variant="caption" color="text.disabled">
                      {new Date(shipment.created_at).toLocaleTimeString('es-CO', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography
                      variant="body2"
                      color="primary"
                      sx={{ cursor: 'pointer', textDecoration: 'underline' }}
                      onClick={() => alert(`Ver detalles del envío ${shipment.id}`)}
                    >
                      Ver Detalles
                    </Typography>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      ) : (
        <Card elevation={2} sx={{ textAlign: 'center', py: 8 }}>
          <CardContent>
            <LocalShippingIcon sx={{ fontSize: 80, color: 'text.disabled', mb: 2 }} />
            <Typography variant="h6" color="text.secondary" gutterBottom>
              No tienes envíos registrados
            </Typography>
            <Typography variant="body2" color="text.disabled">
              Tus envíos aparecerán aquí una vez que los registres
            </Typography>
          </CardContent>
        </Card>
      )}
    </Container>
  );
}
