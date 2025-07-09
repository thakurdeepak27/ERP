import { TextField, InputAdornment, useTheme } from "@mui/material";
import { BaseTextFieldProps } from "@/types/register.types";

const BaseTextField: React.FC<BaseTextFieldProps> = ({
  label,
  value,
  onChange,
  error,
  disabled,
  icon,
  type = "text",
  multiline = false,
  rows = 1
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
      rows={rows}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            {icon}
          </InputAdornment>
        ),
      }}
      sx={{ 
        mb: 2,
        '& .MuiOutlinedInput-root': {
          borderRadius: theme.shape.borderRadius,
          '&:hover fieldset': {
            borderColor: theme.palette.global.colors.icon.primary,
          },
          '&.Mui-focused fieldset': {
            borderColor: theme.palette.global.colors.icon.primary,
            borderWidth: 2
          }
        },
      }} 
    />
  );
};

export default BaseTextField; 