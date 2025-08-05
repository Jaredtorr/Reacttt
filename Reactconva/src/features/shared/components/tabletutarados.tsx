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
import { useAlumnosStore } from "../../shared/components/Stores/useAlumnosStore";

type DatosTutorado = {
  id?: number;
  matricula: string | number;
  nombre?: string;
  apellido_paterno?: string;
  apP?: string;
  apellido_materno?: string;
  apM?: string;
  correoGmail?: string;
  email?: string;
  num?: string;
  numero?: string;
  numTutor?: string;
  numero_tutor?: string;
  fecha?: string;
};

interface TabletutoradosProps {
  tutorados?: DatosTutorado[];
}

const Tabletutorados: React.FC<TabletutoradosProps> = ({ tutorados }) => {
  const { resultados } = useAlumnosStore();
  const hoy = new Date().toLocaleDateString("es-MX");
  
  const datos = tutorados || resultados;

  const obtenerCampo = (alumno: DatosTutorado, posiblesNombres: (keyof DatosTutorado)[]): string => {
    for (const nombre of posiblesNombres) {
      const valor = alumno[nombre];
      if (valor !== undefined && valor !== null) {
        return String(valor);
      }
    }
    return '';
  };

  return (
    <Box sx={{ padding: 2, display: "flex", justifyContent: "center" }}>
      <Box sx={{ width: "100%", maxWidth: 1300 }}>
        <TableContainer component={Paper}>
          <Table size="small">
            <TableHead>
              <TableRow sx={{ backgroundColor: "#2644B3" }}>
                <TableCell sx={{ fontWeight: "bold", fontSize: "0.9rem", color: "#fff" }}>Matrícula</TableCell>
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
                    <img src={Whasappicono} alt="WhatsApp" width={20} height={20} />
                    Número Tutor
                  </Box>
                </TableCell>
                <TableCell sx={{ fontWeight: "bold", fontSize: "0.9rem", color: "#fff" }}>Fecha</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {datos.map((alumno, index) => (
                <TableRow key={alumno.id || index}>
                  <TableCell sx={{ fontSize: "0.85rem" }}>{alumno.matricula}</TableCell>
                  <TableCell sx={{ fontSize: "0.85rem" }}>{obtenerCampo(alumno, ['nombre'])}</TableCell>
                  <TableCell sx={{ fontSize: "0.85rem" }}>
                    {obtenerCampo(alumno, ['apP', 'apellido_paterno'])}
                  </TableCell>
                  <TableCell sx={{ fontSize: "0.85rem" }}>
                    {obtenerCampo(alumno, ['apM', 'apellido_materno'])}
                  </TableCell>
                  <TableCell sx={{ fontSize: "0.85rem" }}>
                    {obtenerCampo(alumno, ['correoGmail', 'email'])}
                  </TableCell>
                  <TableCell sx={{ fontSize: "0.85rem" }}>
                    {obtenerCampo(alumno, ['num', 'numero'])}
                  </TableCell>
                  <TableCell sx={{ fontSize: "0.85rem" }}>
                    {obtenerCampo(alumno, ['numTutor', 'numero_tutor'])}
                  </TableCell>
                  <TableCell sx={{ fontSize: "0.85rem" }}>
                    {obtenerCampo(alumno, ['fecha']) || hoy}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </Box>
  );
};

export default Tabletutorados;