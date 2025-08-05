import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Fondo from "../../../../core/assets/Fondo.png";
import Iconouser from "../../../../core/assets/iconouser.png";
import Iconopassword from "../../../../core/assets/iconpassword.png";
import Iconogoogle from "../../../../core/assets/iconogoogle.png";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    nombre: "",
    correo: "",
    contrasena: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Datos registrados:", formData);
    // Aquí puedes hacer la solicitud POST a tu backend

    navigate("/"); // Navega a login (ruta "/")
  };

  return (
    <div
      className="min-h-screen flex flex-col items-end justify-center bg-cover bg-center"
      style={{ backgroundImage: `url(${Fondo})` }}
    >
      <div className="w-full max-w-xs p-8 bg-white shadow rounded m-8">
        <h2 className="text-2xl font-bold text-yellow-500 mb-6">CREATE ACCOUNT</h2>

        <button className="w-full flex items-center justify-start border border-gray-300 rounded py-2 pl-10 mb-4 hover:bg-gray-100 relative">
          <img
            src={Iconogoogle}
            alt="Google"
            className="absolute left-3 top-1/2 transform -translate-y-1/2 w-[23px] h-[23px]"
          />
          <span className="text-black font-poppins">Sign up with Google</span>
        </button>

        <div className="flex items-center text-gray-400 text-sm mb-4">
          <div className="flex-grow border-t border-gray-400"></div>
          <span className="mx-4">or register with your data</span>
          <div className="flex-grow border-t border-gray-400"></div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-4 relative">
            <img
              src={Iconouser}
              alt="Icono de usuario"
              className="absolute left-3 top-1/2 transform -translate-y-1/2 w-[23px] h-[23px]"
            />
            <input
              type="text"
              name="nombre"
              placeholder="Nombre completo"
              value={formData.nombre}
              onChange={handleChange}
              className="w-full pl-10 pr-3 py-2 rounded text-white placeholder-white focus:outline-none font-poppins"
              style={{ backgroundColor: "#727482" }}
              required
            />
          </div>

          <div className="mb-4 relative">
            <img
              src={Iconouser}
              alt="Icono de usuario"
              className="absolute left-3 top-1/2 transform -translate-y-1/2 w-[23px] h-[23px]"
            />
            <input
              type="email"
              name="correo"
              placeholder="Correo electrónico"
              value={formData.correo}
              onChange={handleChange}
              className="w-full pl-10 pr-3 py-2 rounded text-white placeholder-white focus:outline-none font-poppins"
              style={{ backgroundColor: "#727482" }}
              required
            />
          </div>

          <div className="mb-4 relative">
            <img
              src={Iconopassword}
              alt="Icono de password"
              className="absolute left-3 top-1/2 transform -translate-y-1/2 w-[23px] h-[23px]"
            />
            <input
              type="password"
              name="contrasena"
              placeholder="Contraseña"
              value={formData.contrasena}
              onChange={handleChange}
              className="w-full pl-10 pr-3 py-2 rounded text-white placeholder-white focus:outline-none font-poppins"
              style={{ backgroundColor: "#727482" }}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-yellow-500 text-white py-2 rounded hover:bg-yellow-600"
          >
            REGISTER
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;
