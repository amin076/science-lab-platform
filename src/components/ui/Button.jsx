import React from 'react';
import MuiButton from '@mui/material/Button';

export default function Button({ children, variant = 'contained', color = 'primary', ...rest }) {
  return (
    <MuiButton variant={variant} color={color} {...rest}>
      {children}
    </MuiButton>
  );
}