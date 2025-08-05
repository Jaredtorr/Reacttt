import React from 'react';
import Menu from "../../../shared/components/menu";
import Header from "../../../shared/components/header";
import { 
  Box, 
  Typography, 
  TextField, 
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from "@mui/material";
import Gmailicono from  "../../../../core/assets/gmailicono.png";
import Whasapp from "../../../../core/assets/whasappicono.png";
import Uplogo from "../../../../core/assets/uplogo.png";
import Agregaricono from "../../../../core/assets/agregaricono.png";
import TableGestion from "../../../shared/components/tablegestion";

interface Docente {
  nombre: string;
  apellidoPaterno: string;
  apellidoMaterno: string;
  correo: string;
  telefono: string;
  materia: string;
}

const GestionDocentes: React.FC = () => {
  const [formData, setFormData] = React.useState<Docente>({
    nombre: '',
    apellidoPaterno: '',
    apellidoMaterno: '',
    correo: '',
    telefono: '',
    materia: ''
  });

  const [docentes, setDocentes] = React.useState<Docente[]>([]);
  const [openDialog, setOpenDialog] = React.useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nombre || !formData.apellidoPaterno) {
      alert('Por favor complete los campos obligatorios');
      return;
    }

    setDocentes([...docentes, formData]);
    setFormData({
      nombre: '',
      apellidoPaterno: '',
      apellidoMaterno: '',
      correo: '',
      telefono: '',
      materia: ''
    });
    setOpenDialog(false);
  };

  const handleOpenDialog = () => setOpenDialog(true);
  const handleCloseDialog = () => setOpenDialog(false);

  return (
    <>
      <Header />
      <Menu />

      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem',
        }}
      >
        <Box sx={{
          width: '90%',
          maxWidth: '1000px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginLeft: '2rem',
          marginBottom: '1rem'
        }}>
          <Typography
            variant="h5"
            sx={{
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 'bold',
            }}
          >
            Gestión de Docentes
          </Typography>
          <img 
            src={Agregaricono} 
            alt="Añadir" 
            style={{ 
              width: '24px', 
              height: '24px',
              cursor: 'pointer'
            }} 
            onClick={handleOpenDialog}
          />
        </Box>

        {/* Dialog para añadir docente */}
        <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
          <DialogTitle>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Typography variant="h6" sx={{ fontFamily: 'Poppins', fontWeight: 'bold' }}>
                Añadir Docente
              </Typography>
              <img src={Uplogo} alt="Icono UP" width={49} height={28} />
            </Box>
          </DialogTitle>
          <DialogContent>
            <Typography variant="subtitle1" gutterBottom sx={{ fontFamily: 'Poppins', mb: 3 }}>
              Ingrese los datos del docente
            </Typography>
            <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', gap: 4, flexDirection: 'column' }}>
              <Box sx={{ display: 'flex', gap: 4 }}>
                <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <TextField 
                    label="Nombre" 
                    name="nombre"
                    variant="outlined" 
                    size="small"
                    value={formData.nombre}
                    onChange={handleInputChange}
                    required
                    fullWidth
                  />
                  <TextField 
                    label="Apellido Paterno" 
                    name="apellidoPaterno"
                    variant="outlined" 
                    size="small"
                    value={formData.apellidoPaterno}
                    onChange={handleInputChange}
                    required
                    fullWidth
                  />
                  <TextField 
                    label="Apellido Materno" 
                    name="apellidoMaterno"
                    variant="outlined" 
                    size="small"
                    value={formData.apellidoMaterno}
                    onChange={handleInputChange}
                    fullWidth
                  />
                </Box>

                <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <TextField
                    label="Correo"
                    name="correo"
                    variant="outlined"
                    size="small"
                    value={formData.correo}
                    onChange={handleInputChange}
                    fullWidth 
                    InputProps={{
                      startAdornment: (
                        <img src={Gmailicono} alt="Correo" width="20" height="20" />
                      ),
                    }}
                  />
                  <TextField
                    label="Teléfono"
                    name="telefono"
                    variant="outlined"
                    size="small"
                    value={formData.telefono}
                    onChange={handleInputChange}
                    fullWidth
                    InputProps={{
                      startAdornment: (
                        <img src={Whasapp} alt="Teléfono" width="20" height="20" />
                      ),
                    }}
                  />
                  <TextField
                    label="Materia que imparte"
                    name="materia"
                    variant="outlined"
                    size="small"
                    value={formData.materia}
                    onChange={handleInputChange}
                    fullWidth
                  />
                </Box>
              </Box>
            </Box>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDialog} color="primary">Cancelar</Button>
            <Button 
              onClick={handleSubmit}
              variant="contained" 
              sx={{ 
                backgroundColor: '#1E40AF',
                '&:hover': { backgroundColor: '#1a3a9a' }
              }}
            >
              Guardar
            </Button>
          </DialogActions>
        </Dialog>

        {/* Tabla con margen izquierdo ajustado */}
        <Box 
          sx={{ 
            width: '90%', 
            maxWidth: '1200px', 
            marginTop: '3rem',
            marginLeft: '10rem' // 👈 Aquí mueves la tabla a la izquierda
          }}
        >
          <TableGestion data={docentes} />
        </Box>
      </Box>
    </>
  );
};

export default GestionDocentes;
