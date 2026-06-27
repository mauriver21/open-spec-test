import React from 'react';
import { Button, ButtonProps } from '@mui/material';

export interface PrimaryButtonProps extends ButtonProps {
  label: string;
}

export const PrimaryButton: React.FC<PrimaryButtonProps> = ({ label, ...props }) => {
  return (
    <Button
      variant="contained"
      color="primary"
      sx={{
        textTransform: 'none',
        borderRadius: (theme) => theme.shape.borderRadius,
      }}
      {...props}
    >
      {label}
    </Button>
  );
};
