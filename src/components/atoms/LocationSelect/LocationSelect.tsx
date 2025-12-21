import { TextField, MenuItem } from "@mui/material";

interface Props {
  label: string;
  value: string;
  options: { id: string; code: string; name: string }[];
  onChange: (value: string) => void;
}

export const LocationSelect = ({ label, value, options, onChange }: Props) => (
  <TextField
    fullWidth
    select
    label={label}
    value={value}
    onChange={(e) => onChange(e.target.value)}
    required
  >
    {options.map((location) => (
      <MenuItem key={location.id} value={location.code}>
        {location.name}
      </MenuItem>
    ))}
  </TextField>
);
