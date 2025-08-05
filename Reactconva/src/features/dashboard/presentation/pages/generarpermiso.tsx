import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../../shared/components/header";
import Menu from "../../../shared/components/menu";

const GenerarPermiso: React.FC = () => {
  const navigate = useNavigate();

  const [fecha, setFecha] = useState("");
  const [motivo, setMotivo] = useState("Salud");
  const [docentesSeleccionados, setDocentesSeleccionados] = useState<string[]>([]);

  const listaDocentes = [
    "Marcelo Álvarez Hernández",
    "Sirgei García Ballinas",
    "Jose Pablo Vázquez Cruz",
    "Diana Beatriz Vázquez Cruz",
    "Alonso Guadalupe Hernández Mendoza",
  ];

  const handleDocenteCheck = (docente: string) => {
    setDocentesSeleccionados((prev) =>
      prev.includes(docente)
        ? prev.filter((d) => d !== docente)
        : [...prev, docente]
    );
  };

  const handleGenerarPermiso = () => {
    const permisoData = {
      fecha,
      motivo,
      docentesSeleccionados,
    };
    localStorage.setItem("permisoGenerado", JSON.stringify(permisoData));
    navigate("/Permisos");
  };

  return (
    <div className="flex min-h-screen">
      <Menu />
      <div className="flex flex-col flex-1">
        <Header />
        <div className="flex flex-1 bg-gray-50 p-6 justify-center">
          <div className="flex w-full max-w-6xl">
            <div className="w-2/3 max-w-xl flex flex-col space-y-4 ml-16">
              <div className="rounded-lg p-4">
                <label className="block text-sm font-medium mb-1">Fecha:</label>
                <input
                  type="date"
                  value={fecha}
                  onChange={(e) => setFecha(e.target.value)}
                  className="w-full text-sm px-0 py-2 bg-transparent border-0 border-b-2 border-gray-400 shadow-sm focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="rounded-lg p-4">
                <label className="block text-sm font-medium mb-1">Motivo:</label>
                <select
                  value={motivo}
                  onChange={(e) => setMotivo(e.target.value)}
                  className="w-full text-sm px-0 py-2 bg-transparent border-0 border-b-2 border-gray-400 shadow-sm focus:outline-none focus:border-blue-500"
                >
                  <option>Salud</option>
                  <option>Personal</option>
                  <option>Otro</option>
                </select>
              </div>

              <div className="bg-white rounded-lg shadow-md p-4">
                <label className="block text-base font-semibold mb-4 text-gray-700">Docentes</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {listaDocentes.map((docente, index) => (
                    <label
                      key={index}
                      className="flex items-center space-x-3 border rounded-xl p-4 bg-gradient-to-r from-white to-gray-50 shadow-sm hover:shadow-lg hover:scale-[1.02] transition cursor-pointer"
                    >
                      <div className="flex-shrink-0 bg-blue-600 text-white rounded-full w-10 h-10 flex items-center justify-center text-sm font-bold">
                        {docente.split(" ")[0][0]}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-800">{docente}</p>
                        <p className="text-xs text-gray-500">Docente titular</p>
                      </div>
                      <input
                        type="checkbox"
                        checked={docentesSeleccionados.includes(docente)}
                        onChange={() => handleDocenteCheck(docente)}
                        className="accent-blue-600 w-5 h-5"
                      />
                    </label>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-4">
                <label className="block text-sm font-medium mb-1">Evidencias:</label>
                <input type="file" className="border rounded px-3 py-1 w-full text-sm" />
              </div>

              <div className="bg-white rounded-lg shadow-md p-4 text-right">
                <button
                  className="bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700"
                  onClick={handleGenerarPermiso}
                >
                  Generar Permiso
                </button>
              </div>
            </div>

            <div className="w-1/3 max-w-xs ml-49 mt-19">
              <div className="bg-white rounded-lg shadow-md p-4 text-sm space-y-2">
                <div className="border-b py-1">233335</div>
                <div className="border-b py-1">Alejandro</div>
                <div className="border-b py-1">Toledo</div>
                <div className="border-b py-1">Perez</div>
                <div className="flex items-center border-b py-1">
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
                    alt="WhatsApp"
                    className="w-4 h-4 mr-2"
                  />
                  966-45-53-35
                </div>
                <div className="flex items-center border-b py-1">
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/4/4e/Gmail_Icon.png"
                    alt="Gmail"
                    className="w-4 h-4 mr-2"
                  />
                  233335@ids.upchiapas.edu.mx
                </div>
                <div className="flex items-center py-1">
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
                    alt="WhatsApp"
                    className="w-4 h-4 mr-2"
                  />
                  Tutor fam: 966-115-45-55
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GenerarPermiso;
