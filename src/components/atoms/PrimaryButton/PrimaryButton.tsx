import { Button } from '@mui/material'

interface Props {
  children: React.ReactNode
  type?: 'button' | 'submit',
  disabled?: boolean
  sx?: object
}

export function PrimaryButton({ children, type = 'button', disabled = false ,sx}: Props) {
  return (
    <Button
      type={type}
      fullWidth
      variant="contained"
      size="large"
      disabled={disabled}
      sx={{ mt: 3, mb: 2, ...sx }}
    >
      {children}
    </Button>
  )
}
