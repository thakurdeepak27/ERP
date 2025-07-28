import { TextField, InputAdornment, IconButton, useTheme } from "@mui/material";
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { PasswordFieldProps } from "@/types/register.types";

const PasswordField: React.FC<PasswordFieldProps> = ({
  label,
  value,
  onChange,
  error,
  disabled,
  icon,
  showPassword,
  onTogglePassword
}) => {
  const theme = useTheme();
  
  return (
    <TextField 
      label={label}
      type={showPassword ? "text" : "password"}
      variant="outlined" 
      fullWidth
      value={value}
      onChange={(e) => onChange(e.target.value)}
      error={!!error}
      helperText={error}
      disabled={disabled}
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
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            {icon}
          </InputAdornment>
        ),
        endAdornment: (
          <InputAdornment position="end">
            <IconButton
              onClick={onTogglePassword}
              edge="end"
              disabled={disabled}
            >
              {showPassword ? <VisibilityOff /> : <Visibility />}
            </IconButton>
          </InputAdornment>
        ),
      }}
    />
  );
};

export default PasswordField; 