import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Box
} from "@mui/material";
import Gmailicono from "../../../core/assets/gmailicono.png";
import Whasappicono from "../../../core/assets/whasappicono.png";

const TableGestion = () => {
  // Datos de ejemplo para mostrar la tabla (puedes quitar o cambiar)
  const datosEjemplo = [
    {
      matricula: "123456",
      nombre: "Juan",
      apellidoP: "Pérez",
      apellidoM: "López",
      correo: "juan@mail.com",
      numero: "1234567890",
      numeroTutor: "0987654321",
      fecha: "01/08/2025"
    },
    {
      matricula: "654321",
      nombre: "María",
      apellidoP: "Gómez",
      apellidoM: "Martínez",
      correo: "maria@mail.com",
      numero: "2345678901",
      numeroTutor: "1098765432",
      fecha: "02/08/2025"
    }
  ];

  return (
    <Box sx={{ padding: 2, display: "flex", justifyContent: "center" }}>
      <Box sx={{ width: "100%", maxWidth: 1300 }}>
        <TableContainer component={Paper}>
          <Table size="small">
            <TableHead>
              <TableRow sx={{ backgroundColor: "#2644B3" }}>
               
                <TableCell sx={{ fontWeight: "bold", fontSize: "0.9rem", color: "#fff" }}>Nombre(s)</TableCell>
                <TableCell sx={{ fontWeight: "bold", fontSize: "0.9rem", color: "#fff" }}>Apellido P</TableCell>
                <TableCell sx={{ fontWeight: "bold", fontSize: "0.9rem", color: "#fff" }}>Apellido M</TableCell>
                <TableCell sx={{ fontWeight: "bold", fontSize: "0.9rem", color: "#fff" }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <img src={Gmailicono} alt="Gmail" width={20} height={20} />
                    Correo
                  </Box>
                </TableCell>
                <TableCell sx={{ fontWeight: "bold", fontSize: "0.9rem", color: "#fff" }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <img src={Whasappicono} alt="WhatsApp" width={20} height={20} />
                    Número
                  </Box>
                </TableCell>
                <TableCell sx={{ fontWeight: "bold", fontSize: "0.9rem", color: "#fff" }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                   
                    Materia
                  </Box>
                </TableCell>
                <TableCell sx={{ fontWeight: "bold", fontSize: "0.9rem", color: "#fff" }}>Fecha</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {datosEjemplo.map((item, index) => (
                <TableRow key={index}>
                  
                  <TableCell sx={{ fontSize: "0.85rem" }}>{item.nombre}</TableCell>
                  <TableCell sx={{ fontSize: "0.85rem" }}>{item.apellidoP}</TableCell>
                  <TableCell sx={{ fontSize: "0.85rem" }}>{item.apellidoM}</TableCell>
                  <TableCell sx={{ fontSize: "0.85rem" }}>{item.correo}</TableCell>
                  <TableCell sx={{ fontSize: "0.85rem" }}>{item.numero}</TableCell>
                  <TableCell sx={{ fontSize: "0.85rem" }}>{item.Materia}</TableCell>
                  <TableCell sx={{ fontSize: "0.85rem" }}>{item.fecha}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </Box>
  );
};

export default TableGestion;
