import { Box, Typography, useTheme } from "@mui/material";
import { FormSectionProps } from "@/types/register.types";

const FormSection: React.FC<FormSectionProps> = ({ 
  title, 
  icon, 
  children 
}) => {
  const theme = useTheme();
  
  return (
    <Box sx={{ mb: 4 }}>
      <Typography 
        variant="h6" 
        sx={{ 
          mb: 2,
          color: theme.palette.global.colors.text.primary,
          fontWeight: 'medium',
          display: 'flex',
          alignItems: 'center',
          gap: 1
        }}
      >
        {icon} {title}
      </Typography>
      {children}
    </Box>
  );
};

export default FormSection; 