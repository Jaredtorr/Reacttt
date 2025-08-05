import { useNavigate } from "react-router-dom";
import Logoup from "../../../core/assets/logoup.png";
import Iconotutorados from "../../../core/assets/iconotutorados.png";
import Iconoevidences from "../../../core/assets/iconoevidences.png";
import Iconopermisos from "../../../core/assets/iconopermisos.png";
import Iconosalir from "../../../core/assets/Iconosalir.png";
import IconogenerarPermisos from "../../../core/assets/iconogenerarpermisos.png";
import Iconogestiondocentes from "../../../core/assets/iconogestiondocentes.png";

export default function Menu() {
  const navigate = useNavigate();

  return (
    <div className="w-56 h-screen bg-[#FBAB1C] text-white flex flex-col fixed top-0 left-0 z-10">
      {/* Logo */}
      <div className="flex justify-center mt-4">
        <img src={Logoup} alt="Logo UP Chiapas" className="w-24 mb-8" />
      </div>

      {/* Menú */}
      <div className="flex flex-col w-full items-start px-0 space-y-2 mt-4">
        <MenuItem
          icon={<img src={Iconotutorados} alt="Tutorados" className="w-5 h-5" />}
          text="Tutorados"
          to="/Tutorados"
          navigate={navigate}
        />
        <MenuItem
          icon={<img src={Iconoevidences} alt="Evidencias" className="w-5 h-5" />}
          text="Evidencias"
          to="/Evidences"
          navigate={navigate}
        />
        <MenuItem
          icon={<img src={Iconopermisos} alt="Permisos" className="w-5 h-5" />}
          text="Permisos"
          to="/Permisos"
          navigate={navigate}
        />
        <MenuItem
          icon={<img src={IconogenerarPermisos} alt="Generar Permiso" className="w-5 h-5" />}
          text="Generar Permiso"
          to="/GenerarPermiso"
          navigate={navigate}
        />
        <MenuItem
          icon={<img src={Iconogestiondocentes} alt="Gestión Docentes" className="w-5 h-5" />}
          text="Gestión Docentes"
          to="/GestionDocentes"
          navigate={navigate}
        />
      </div>

      {/* Botón Salir */}
      <div className="w-full mt-auto mb-32">
        <MenuItem
          icon={<img src={Iconosalir} alt="Salir" className="w-5 h-5" />}
          text="Salir"
          to="/"
          navigate={navigate}
        />
      </div>
    </div>
  );
}

function MenuItem({ icon, text, to, navigate, active }) {
  return (
    <button
      onClick={() => navigate(to)}
      className={`flex w-full items-center px-6 py-3 space-x-3 ${
        active ? 'bg-orange-500' : 'hover:bg-orange-500'
      } transition text-left`}
    >
      <span className="text-lg">{icon}</span>
      <span className="font-semibold text-md">{text}</span>
    </button>
  );
}
