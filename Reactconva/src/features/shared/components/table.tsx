import { DataGrid } from "@mui/x-data-grid";
import type { GridColDef } from "@mui/x-data-grid";
import { Box } from "@mui/material";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import { useAlumnosStore } from "../../shared/components/Stores/useAlumnosStore";

const Table = () => {
  const { resultados } = useAlumnosStore();

  // DEBUGGING ADICIONAL: Agregar breakpoint aquí para ver datos originales
  console.log("Datos completos de resultados:", resultados);
  console.log("Primer elemento:", resultados[0]);
  console.log("Valor exacto del nombre:", `"${resultados[0]?.nombre}"`);
  console.log("Longitud del nombre:", resultados[0]?.nombre?.length);

  if (!resultados || resultados.length === 0)
    return <p style={{ padding: "1rem" }}>No hay resultados aún.</p>;

  const columns: GridColDef[] = [
    {
      field: "matricula",
      headerName: "Matrícula",
      flex: 1,
      headerClassName: "header-blue",
      align: "center",
      headerAlign: "center",
    },
    {
      field: "nombres",
      headerName: "Nombre(s)",
      flex: 1,
      headerClassName: "header-blue",
      align: "center",
      headerAlign: "center",
    },
    {
      field: "apellidos",
      headerName: "Apellidos",
      flex: 1,
      headerClassName: "header-blue",
      align: "center",
      headerAlign: "center",
    },
    {
      field: "permisos",
      headerName: "Permisos",
      flex:1,
      headerClassName: "header-blue",
      align: "center",
      headerAlign: "center",
    },
    {
      field: "fecha",
      headerName: "Fecha",
      flex: 0.7,
      headerClassName: "header-blue",
      align: "center",
      headerAlign: "center",
    },
    {
      field: "evidencias",
      headerName: "Evidencias",
      flex: 0.5,
      headerClassName: "header-blue",
      align: "center",
      headerAlign: "center",
      renderCell: () => (
        <a href="#" target="_blank" rel="noopener noreferrer">
          <PictureAsPdfIcon sx={{ color: "red" }} />
        </a>
      ),
    },
  ];

  // Mapeo usando la estructura real de datos que llega al componente
  const rows = resultados.map((alumno, index) => ({
    id: index, // Usar index ya que no viene ID en la estructura transformada
    matricula: alumno.matricula,
    // PROBLEMA: El nombre se está perdiendo en la transformación de datos
    // Verifica donde llamas setResultados() y cómo mapeas el campo 'nombre'
    nombres: alumno.nombre && alumno.nombre.trim() !== "" 
      ? alumno.nombre 
      : "❌ Revisar transformación de datos",
    // Los apellidos sí vienen correctamente como apP y apM
    apellidos: `${alumno.apP || ""} ${alumno.apM || ""}`.trim() || "Sin apellidos",
    // Como no viene fecha en la estructura transformada, usar fecha actual
    fecha: new Date().toLocaleDateString("es-MX"),
  }));

  return (
    <Box
      sx={{
        width: "100%",
        marginTop: 2,
      }}
    >
      <DataGrid
        autoHeight
        rows={rows}
        columns={columns}
        disableRowSelectionOnClick
        hideFooterPagination
        hideFooterSelectedRowCount
        disableColumnSelector
        disableColumnFilter
        sx={{
          "& .header-blue": {
            backgroundColor: "#2644B3",
            color: "#fff",
            fontWeight: "bold",
            fontSize: 14,
          },
          "& .MuiDataGrid-cell": {
            fontSize: 14,
            justifyContent: "center",
            alignItems: "center",
            display: "flex",
          },
          "& .MuiDataGrid-columnHeaders": {
            borderBottom: "2px solid #e0e0e0",
          },
          "& .MuiDataGrid-cell:focus": {
            outline: "none",
          },
          "& .MuiDataGrid-cell:focus-within": {
            outline: "none",
          },
          "& .MuiDataGrid-columnHeader:focus": {
            outline: "none",
          },
          "& .MuiDataGrid-columnHeader:focus-within": {
            outline: "none",
          },
        }}
      />
    </Box>
  );
};

export default Table;