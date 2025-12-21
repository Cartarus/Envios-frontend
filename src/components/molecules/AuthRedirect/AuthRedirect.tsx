// components/molecules/AuthRedirect/AuthRedirect.tsx
import { Typography, Link, Box } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'

interface Props {
  text: string
  linkText: string
  to: string
}

export function AuthRedirect({ text, linkText, to }: Props) {
  return (
    <Box sx={{ textAlign: 'center', mt: 2 }}>
      <Typography variant="body2" color="text.secondary">
        {text}{' '}
        <Link
          component={RouterLink}
          to={to}
          underline="hover"
          sx={{ fontWeight: 500 }}
        >
          {linkText}
        </Link>
      </Typography>
    </Box>
  )
}
