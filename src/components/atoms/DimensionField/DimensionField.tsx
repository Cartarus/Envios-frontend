import { TextField } from "@mui/material";

interface Props {
  label: string;
  value: number | "";
  onChange: (value: number | "") => void;
}

export const DimensionField = ({ label, value, onChange }: Props) => (
  <TextField
    fullWidth
    type="number"
    label={label}
    value={value}
    onChange={(e) =>
      onChange(e.target.value === "" ? "" : Number(e.target.value))
    }
    required
    sx={{
      "& input[type=number]": { MozAppearance: "textfield" },
      "& input[type=number]::-webkit-inner-spin-button": {
        WebkitAppearance: "none",
      },
    }}
  />
);
