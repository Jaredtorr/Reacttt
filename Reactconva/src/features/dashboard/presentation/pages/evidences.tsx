import Menu from '../../../shared/components/menu';
import Header from "../../../shared/components/header";
import Table from '../../../shared/components/table';
import { Box, Typography } from '@mui/material';
import React from 'react';

const Evidences: React.FC = () => {
  return (
    <>
      <Header />
      <Menu />

      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',   // Centra horizontalmente los hijos
          justifyContent: 'center',
          padding: '2rem',
        }}
      >
        <Typography 
          variant="h5" 
          gutterBottom 
          sx={{ 
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 700,
            alignSelf: 'flex-start', // alinea el texto a la izquierda dentro del Box padre
            marginLeft: '15rem',      // mueve el texto a la derecha
          }}
        >
          Evidences
        </Typography>

        {/* Contenedor para el título y la tabla */}
        <Box 
          sx={{ 
            width: '89%', 
            maxWidth: 1200,  // Se puede usar número (px) directamente
            marginTop: '3rem', 
            marginLeft: '10rem' 
          }}
        >
          <Table />
        </Box>
      </Box>
    </>
  );
};

export default Evidences;
