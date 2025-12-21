import { Button } from '@mui/material'

interface Props {
  children: React.ReactNode
  type?: 'button' | 'submit',
  disabled?: boolean
  sx?: object,
  onClick?: () => void
}

export function PrimaryButton({ children, type = 'button', disabled = false ,sx, onClick}: Props) {
  return (
    <Button
      type={type}
      fullWidth
      variant="contained"
      size="large"
      disabled={disabled}
      onClick={onClick}
      sx={{ mt: 3, mb: 2, ...sx }}
    >
      {children}
    </Button>
  )
}
