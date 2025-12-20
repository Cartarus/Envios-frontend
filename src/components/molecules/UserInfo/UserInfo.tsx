import { Box, Typography } from '@mui/material'

interface Props {
  name: string
  email: string
}

export const UserInfo = ({ name, email }: Props) => {
  return (
    <Box sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h5" gutterBottom>
        {name}
      </Typography>
      <Typography variant="body1" color="text.secondary">
        {email}
      </Typography>
    </Box>
  )
}
