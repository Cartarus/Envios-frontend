import { TextField } from '@mui/material'

interface Props {
  label: string
  value: string
  type?: string
  onChange: (value: string) => void
  autoComplete?: string
  autoFocus?: boolean
}

export function TextInput({
  label,
  value,
  type = 'text',
  onChange,
  autoComplete,
  autoFocus
}: Props) {
  return (
    <TextField
      fullWidth
      label={label}
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      margin="normal"
      required
      autoComplete={autoComplete}
      autoFocus={autoFocus}
    />
  )
}
