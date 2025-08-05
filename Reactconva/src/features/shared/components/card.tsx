import React from "react";
import Iconopermisos from "../../../core/assets/iconopermisos.png";
import Iconopdf from "../../../core/assets/iconopdf.png";

interface Student {
  id: string;
  nombre: string;
  apellidoPaterno: string;
  apellidoMaterno: string;
  nivel: string;
  mes: string;
  tipo: string;
  evidencia?: string;
}

interface CardProps {
  fechaPermiso?: string;
  estudiantes?: Student[];
}

const Card: React.FC<CardProps> = ({
  fechaPermiso = "28 de Junio del 2025",
  estudiantes = [
    {
      id: "233335",
      nombre: "All",
      apellidoPaterno: "Lopez",
      apellidoMaterno: "Zunun",
      nivel: "3",
      mes: "Junio",
      tipo: "Personal",
      evidencia: "doc1.pdf",
    },
    {
      id: "233339",
      nombre: "Daniel",
      apellidoPaterno: "Perez",
      apellidoMaterno: "Toledo",
      nivel: "4",
      mes: "Marzo",
      tipo: "Otro",
      evidencia: "doc2.pdf",
    },
    {
      id: "233325",
      nombre: "David",
      apellidoPaterno: "Chanona",
      apellidoMaterno: "Mendez",
      nivel: "1",
      mes: "Mayo",
      tipo: "Salud",
      evidencia: "doc3.pdf",
    },
  ],
}) => {
  return (
    <div className="border border-gray-200 rounded-md shadow-sm w-full bg-white">
      {/* ENCABEZADO COMPACTO */}
      <div className="flex items-center px-4 py-3 space-x-3">
        <div className="bg-[#2944BB] rounded-full p-1 w-8 h-8 flex items-center justify-center">
          <img src={Iconopermisos} alt="icono" className="w-5 h-5 object-contain" />
        </div>

        <div className="flex flex-col">
          <div className="bg-[#2944BB] text-white px-3 py-1 rounded-md text-xs font-semibold">
            Historial
          </div>
          <span className="text-xs text-gray-500">{fechaPermiso}</span>
        </div>

        <hr className="flex-grow border border-gray-300" />

        <div className="text-md font-semibold text-black ml-3">Permisos</div>
      </div>

      {/* TABLA COMPACTA PERO LEGIBLE */}
      <div className="overflow-x-auto w-full">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-3 py-2 text-left text-xs font-bold text-black uppercase">Matrícula</th>
              <th className="px-3 py-2 text-left text-xs font-bold text-black uppercase">Nombre</th>
              <th className="px-3 py-2 text-left text-xs font-bold text-black uppercase">Apellido P</th>
              <th className="px-3 py-2 text-left text-xs font-bold text-black uppercase">Apellido M</th>
              <th className="px-3 py-2 text-left text-xs font-bold text-black uppercase">Permisos</th>
              <th className="px-3 py-2 text-left text-xs font-bold text-black uppercase">Fechas</th>
              <th className="px-3 py-2 text-left text-xs font-bold text-black uppercase">Asunto</th>
              <th className="px-3 py-2 text-left text-xs font-bold text-black uppercase">Evidencia</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200 text-sm text-black">
            {estudiantes.map((estudiante, index) => (
              <tr key={index}>
                <td className="px-3 py-2 whitespace-nowrap">{estudiante.id}</td>
                <td className="px-3 py-2 whitespace-nowrap">{estudiante.nombre}</td>
                <td className="px-3 py-2 whitespace-nowrap">{estudiante.apellidoPaterno}</td>
                <td className="px-3 py-2 whitespace-nowrap">{estudiante.apellidoMaterno}</td>
                <td className="px-3 py-2 whitespace-nowrap">{estudiante.nivel}</td>
                <td className="px-3 py-2 whitespace-nowrap">{estudiante.mes}</td>
                <td className="px-3 py-2 whitespace-nowrap">{estudiante.tipo}</td>
                <td className="px-3 py-2 whitespace-nowrap">
                  {estudiante.evidencia && (
                    <img src={Iconopdf} alt="PDF" className="h-4 mx-auto" />
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Card;