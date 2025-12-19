import { Button } from '@mui/material'

interface Props {
  children: React.ReactNode
  type?: 'button' | 'submit'
}

export function PrimaryButton({ children, type = 'button' }: Props) {
  return (
    <Button
      type={type}
      fullWidth
      variant="contained"
      size="large"
      sx={{ mt: 3, mb: 2 }}
    >
      {children}
    </Button>
  )
}
