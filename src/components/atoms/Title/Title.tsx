import { Typography } from '@mui/material'

interface Props {
  children: React.ReactNode
}

export const Title = ({ children }: Props) => {
  return (
    <Typography variant="h3" gutterBottom color="primary">
      {children}
    </Typography>
  )
}
