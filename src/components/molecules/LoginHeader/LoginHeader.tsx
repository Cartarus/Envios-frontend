import { Box, Typography } from '@mui/material'
import { LocalShipping } from '@mui/icons-material'


interface Props {
  textHeader: string
}

export function LoginHeader({textHeader}:Props) {
  return (
    <Box sx={{ textAlign: 'center', mb: 3 }}>
      <LocalShipping sx={{ fontSize: 48, color: 'primary.main', mb: 1 }} />
      <Typography variant="h4" component="h1" gutterBottom>
        Sistema de Envíos
      </Typography>
      <Typography variant="body2" color="text.secondary">
        {textHeader}
      </Typography>
    </Box>
  )
}
