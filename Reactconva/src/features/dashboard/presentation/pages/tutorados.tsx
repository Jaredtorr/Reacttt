import {
  Box,
  Typography,
  Modal,
  TextField,
  Button,
  Grid,
  Stack,
  InputAdornment,
} from "@mui/material";
import Header from "../../../shared/components/header";
import Menu from "../../../shared/components/menu";
import Tabletutorados from "../../../shared/components/tabletutarados";
import axios from "axios";
import { useEffect, useState } from "react";
import Agregaricono from "../../../../core/assets/agregaricono.png";
import GmailIcon from "../../../../core/assets/gmailicono.png";
import WhatsappIcon from "../../../../core/assets/whasappicono.png";
import Uplogo from "../../../../core/assets/uplogo.png";

interface Tutorado {
  id: number;
  matricula: number;
  apellido_paterno: string;
  apellido_materno: string;
  email: string;
  numero: string;
  numero_tutor: string;
  fecha: string;
}

const Tutorados = () => {
  const [tutorados, setTutorados] = useState<Tutorado[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [openModal, setOpenModal] = useState(false);

  // Estados para inputs del formulario
  const [nombre, setNombre] = useState("");
  const [apellidoP, setApellidoP] = useState("");
  const [apellidoM, setApellidoM] = useState("");
  const [matricula, setMatricula] = useState("");
  const [correo, setCorreo] = useState("");
  const [telefono, setTelefono] = useState("");
  const [materia, setMateria] = useState("");

  // Validación simple: Campos obligatorios
  const [errorNombre, setErrorNombre] = useState(false);
  const [errorApellidoP, setErrorApellidoP] = useState(false);

  useEffect(() => {
    const fetchTutorados = async () => {
      try {
        const response = await axios.get<Tutorado[]>(
          "https://json-api-pied.vercel.app/api/tutorado"
        );
        setTutorados(response.data);
        setLoading(false);
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("Ocurrió un error desconocido");
        }
        setLoading(false);
        console.error("Error fetching tutorados:", err);
      }
    };

    fetchTutorados();
  }, []);

  const handleGuardar = () => {
    let valid = true;
    if (nombre.trim() === "") {
      setErrorNombre(true);
      valid = false;
    } else {
      setErrorNombre(false);
    }
    if (apellidoP.trim() === "") {
      setErrorApellidoP(true);
      valid = false;
    } else {
      setErrorApellidoP(false);
    }
    if (!valid) return;

    const nuevoDocente = {
      nombre,
      apellidoP,
      apellidoM,
      matricula,
      correo,
      telefono,
      materia,
    };

    console.log("Datos a guardar:", nuevoDocente);

    // Aquí puedes agregar la lógica para enviar los datos al backend

    // Limpiar campos y cerrar modal
    setOpenModal(false);
    setNombre("");
    setApellidoP("");
    setApellidoM("");
    setMatricula("");
    setCorreo("");
    setTelefono("");
    setMateria("");
  };

  if (loading) {
    return (
      <Box sx={{ display: "flex" }}>
        <Menu />
        <Box sx={{ flex: 1 }}>
          <Header />
          <Box sx={{ p: 3 }}>
            <Typography>Cargando tutorados...</Typography>
          </Box>
        </Box>
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ display: "flex" }}>
        <Menu />
        <Box sx={{ flex: 1 }}>
          <Header />
          <Box sx={{ p: 3 }}>
            <Typography color="error">Error: {error}</Typography>
          </Box>
        </Box>
      </Box>
    );
  }

  return (
    <Box sx={{ display: "flex" }}>
      <Menu />
      <Box sx={{ flex: 1 }}>
        <Header />

        {/* Ícono de agregar */}
        <Box sx={{ position: "relative", p: 3 }}>
          <Box
            sx={{
              position: "absolute",
              top: 35,
              right: 59,
              cursor: "pointer",
            }}
            onClick={() => setOpenModal(true)}
          >
            <img
              src={Agregaricono}
              alt="Agregar tutorado"
              width={40}
              height={40}
            />
          </Box>
        </Box>

        {/* Modal */}
        <Modal
          open={openModal}
          onClose={() => setOpenModal(false)}
          aria-labelledby="modal-title"
          aria-describedby="modal-description"
        >
          <Box
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              bgcolor: "background.paper",
              boxShadow: 24,
              p: 5,
              borderRadius: 2,
              width: "95%",
              maxWidth: 1200,
            }}
          >
            {/* Título a la izquierda, imagen a la derecha */}
            <Box
              sx={{
                mb: 3,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Box>
                <Typography variant="h6" mb={0} fontWeight="bold">
                  Añadir Tutorado
                </Typography>
                <Typography>Ingrese los datos del turado</Typography>
              </Box>
              <img
                src={Uplogo}
                alt="Imagen del formulario"
                style={{ maxWidth: "55px", width: "100%", height: "auto" }}
              />
            </Box>

            <Grid container spacing={6} sx={{ px: 4 }}>
              {/* Columna izquierda */}
              <Grid item xs={12} md={6} sx={{ pr: 5 }}>
                <Stack spacing={6} sx={{ width: "100%" }}>
                  <TextField
                    placeholder="Nombre *"
                    variant="outlined"
                    fullWidth
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    error={errorNombre}
                    helperText={errorNombre ? "El nombre es obligatorio" : ""}
                    sx={{ minWidth: 450 }}
                  />
                  <TextField
                    placeholder="Apellido Paterno *"
                    variant="outlined"
                    fullWidth
                    value={apellidoP}
                    onChange={(e) => setApellidoP(e.target.value)}
                    error={errorApellidoP}
                    helperText={
                      errorApellidoP
                        ? "El apellido paterno es obligatorio"
                        : ""
                    }
                    sx={{ minWidth: 450 }}
                  />
                  <TextField
                    placeholder="Apellido Materno"
                    variant="outlined"
                    fullWidth
                    value={apellidoM}
                    onChange={(e) => setApellidoM(e.target.value)}
                    sx={{ minWidth: 450 }}
                  />
                  <TextField
                    placeholder="Matrícula"
                    variant="outlined"
                    fullWidth
                    value={matricula}
                    onChange={(e) => setMatricula(e.target.value)}
                    sx={{ minWidth: 450 }}
                  />
                </Stack>
              </Grid>

              {/* Columna derecha */}
              <Grid item xs={12} md={6} sx={{ pl: 5 }}>
                <Stack spacing={6} sx={{ width: "100%" }}>
                  <TextField
                    placeholder="Correo"
                    variant="outlined"
                    fullWidth
                    value={correo}
                    onChange={(e) => setCorreo(e.target.value)}
                    sx={{ minWidth: 450 }}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <img src={GmailIcon} alt="gmail" width={20} />
                        </InputAdornment>
                      ),
                    }}
                  />
                  <TextField
                    placeholder="Num:Alumno"
                    variant="outlined"
                    fullWidth
                    value={telefono}
                    onChange={(e) => setTelefono(e.target.value)}
                    sx={{ minWidth: 450 }}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <img src={WhatsappIcon} alt="whatsapp" width={20} />
                        </InputAdornment>
                      ),
                    }}
                  />
                  <TextField
                    placeholder="Num:Tutor Fam"
                    variant="outlined"
                    fullWidth
                    value={materia}
                    onChange={(e) => setMateria(e.target.value)}
                    sx={{ minWidth: 450 }}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <img src={WhatsappIcon} alt="whatsapp" width={20} />
                        </InputAdornment>
                      ),
                    }}
                  />
                </Stack>
              </Grid>
            </Grid>

            <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 5 }}>
              <Button
                onClick={() => setOpenModal(false)}
                sx={{ mr: 2, color: "#1976d2" }}
              >
                CANCELAR
              </Button>
              <Button variant="contained" onClick={handleGuardar}>
                GUARDAR
              </Button>
            </Box>
          </Box>
        </Modal>

        {/* Lista de tutorados */}
        <Box
          sx={{
            p: 3,
            display: "flex",
            flexDirection: "column",
            backgroundColor: "transparent",
          }}
        >
          <Box
            sx={{
              width: "100%",
              mb: 6,
              display: "flex",
              justifyContent: "flex-start",
            }}
          >
            <Typography
              variant="h4"
              gutterBottom
              sx={{
                fontWeight: "bold",
                color: "text.primary",
                ml: 35,
              }}
            >
              Lista de Tutorados
            </Typography>
          </Box>

          <Box
            sx={{
              width: "90%",
              maxWidth: 1100,
              ml: "auto",
              mr: 14,
              overflow: "auto",
              "& .MuiPaper-root": {
                boxShadow: "none",
                backgroundColor: "transparent",
              },
            }}
          >
            <Tabletutorados tutorados={tutorados} />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Tutorados;
