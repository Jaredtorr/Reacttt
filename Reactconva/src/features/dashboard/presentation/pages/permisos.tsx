import React, { useEffect, useState } from "react";
import Header from "../../../shared/components/header";
import Menu from "../../../shared/components/menu";
import Educacion from "../../../../core/assets/educacion.png";
import Utyp from "../../../../core/assets/utyp.jpg";
import Secretariaeducacion from "../../../../core/assets/secretariaeducacion.jpg";
import Humanismo from "../../../../core/assets/humanismo.png";
import Logopermisos from "../../../../core/assets/logopermisos.jpg";

const Permisos: React.FC = () => {
  const [permiso, setPermiso] = useState<any>(null);

  useEffect(() => {
    const data = localStorage.getItem("permisoGenerado");
    if (data) {
      setPermiso(JSON.parse(data));
    }
  }, []);

  return (
    <>
      <Header />
      <Menu />

      <div className="min-h-screen py-8 bg-gray-100">
        <div
          className="max-w-4xl mx-auto my-8 p-6 rounded-lg shadow-lg border border-gray-300 relative"
          style={{
            backgroundImage: `url(${Logopermisos})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          <div className="absolute inset-0 bg-white bg-opacity-70 z-0 rounded-lg"></div>

          <div className="relative z-10">
            <div className="flex justify-between items-start mb-6">
              <div className="font-bold text-xl italic text-gray-700">
                & Educación
              </div>
              <div className="flex gap-3">
                <img src={Educacion} alt="Educación" className="h-12 w-auto object-contain" />
                <img src={Utyp} alt="UTyP" className="h-12 w-auto object-contain" />
                <img src={Secretariaeducacion} alt="Secretaría" className="h-12 w-auto object-contain" />
                <img src={Humanismo} alt="Humanismo" className="h-12 w-auto object-contain" />
              </div>
            </div>

            <div className="text-center mb-8">
              <h1 className="text-2xl font-bold uppercase text-gray-800 tracking-wider">
                SECRETARÍA ACADÉMICA
              </h1>
              <h2 className="text-lg font-semibold text-gray-700 mt-2">
                Ingeniería en Tecnologías de la Información e Innovación Digital
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                Suchiapa, Chiapas; {permiso?.fecha ?? "Fecha no definida"}
              </p>
            </div>

            <hr className="border-t-2 border-gray-300 my-6" />

            <div className="mb-8 text-gray-800 space-y-2">
              <h3 className="font-bold text-lg">Rocío Crystal Hernández Camacho</h3>
              {permiso?.docentesSeleccionados?.map((docente: string, index: number) => (
                <p key={index}>{docente}</p>
              ))}
              <p className="mt-3">Ingeniería en Tecnologías de la Información e Innovación Digital</p>
              <p>Universidad Politécnica de Chiapas</p>
            </div>

            <div className="mb-8 text-gray-700 leading-relaxed">
              <p className="mb-4">
                Por medio de la presente me dirijo a usted de la manera más atenta, para hacer de su conocimiento que el C. Héctor Alonso Molina Jiménez, estudiante de la carrera de Ingeniería en Software con matrícula 233369, no asistió a clases el {permiso?.fecha ?? "fecha no disponible"}, por motivos de {permiso?.motivo?.toLowerCase() ?? "no especificado"}; por lo que solicito de ustedes su apoyo para recibirle tareas, así como otras actividades realizadas en su ausencia.
              </p>
              <p>Sin más por el momento, le reitero mis más cordiales saludos.</p>
            </div>

            <hr className="border-t-2 border-gray-300 my-6" />

            <div className="text-center mb-8">
              <p className="font-bold text-gray-800">Atentamente</p>
              <p className="italic text-gray-700">"Tecnología para el Bien Común"</p>
            </div>

            <div className="text-right">
              <p className="font-bold text-gray-800">Mtro. Ali Santiago López Zunún</p>
              <p className="text-gray-700">Tutor académico</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Permisos;
 