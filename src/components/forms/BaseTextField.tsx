import {
  TextField,
  InputAdornment,
  useTheme,
  BaseTextFieldProps,
} from "@mui/material";

const BaseTextField: React.FC<BaseTextFieldProps> = ({
  label,
  value,
  onChange,
  error,
  disabled,
  icon,
  type = "text",
  multiline = false,
  minRows = 1,
  maxRows,
}) => {
  const theme = useTheme();

  return (
    <TextField
      label={label}
      type={type}
      variant="outlined"
      fullWidth
      value={value}
      onChange={(e) => onChange(e.target.value)}
      error={!!error}
      helperText={error}
      disabled={disabled}
      multiline={multiline}
      minRows={minRows}
      maxRows={maxRows}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">{icon}</InputAdornment>
        ),
      }}
      sx={{
        mb: 2,
        "& .MuiOutlinedInput-root": {
          borderRadius: theme.shape.borderRadius,
        },
        "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline":
          {
            borderColor: "#ccc !important",
          },

        "& .MuiOutlinedInput-root.Mui-focused": {
          boxShadow: "none !important",
        },

        "& input:-webkit-autofill": {
          WebkitBoxShadow: "0 0 0 100px white inset !important",
          WebkitTextFillColor: "inherit !important",
        },
      }}
    />
  );
};

export default BaseTextField;
