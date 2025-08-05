import { useNavigate } from "react-router-dom";
import Fondo from "../../../../core/assets/Fondo.png";
import Iconouser from "../../../../core/assets/iconouser.png";
import Iconopassword from "../../../../core/assets/iconpassword.png";
import Iconogoogle from "../../../../core/assets/iconogoogle.png";

const Login: React.FC = () => {
  const navigate = useNavigate();

  const handleLogin = () => {
    // Aquí puedes agregar lógica de validación/autenticación si quieres
    navigate("/home");
  };

  return (
    <div
      className="min-h-screen flex flex-col items-end justify-center bg-cover bg-center"
      style={{
        backgroundImage: `url(${Fondo})`,
      }}
    >
      <div className="w-full max-w-xs p-8 bg-white shadow rounded m-8">
        <h2 className="text-2xl font-bold text-yellow-500 mb-6">WELCOME BACK</h2>

        <button className="w-full flex items-center justify-start border border-gray-300 rounded py-2 pl-10 mb-4 hover:bg-gray-100 relative">
          <img
            src={Iconogoogle}
            alt="Google"
            className="absolute left-3 top-1/2 transform -translate-y-1/2 w-[23px] h-[23px]"
          />
          <span className="text-black font-poppins">Log in with Google</span>
        </button>

        <div className="flex items-center text-gray-400 text-sm mb-4">
          <div className="flex-grow border-t border-gray-400"></div>
          <span className="mx-4">or log in with username</span>
          <div className="flex-grow border-t border-gray-400"></div>
        </div>

        <div className="mb-4 relative">
          <img
            src={Iconouser}
            alt="Icono de usuario"
            className="absolute left-3 top-1/2 transform -translate-y-1/2 w-[23px] h-[23px]"
          />
          <input
            type="text"
            placeholder="Username"
            className="w-full pl-10 pr-3 py-2 rounded text-white placeholder-white focus:outline-none font-poppins"
            style={{ backgroundColor: "#727482" }}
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
            placeholder="Password"
            className="w-full pl-10 pr-3 py-2 rounded text-white placeholder-white focus:outline-none font-poppins"
            style={{ backgroundColor: "#727482" }}
          />
        </div>

        <div className="flex items-center justify-between mb-4">
          <label className="flex items-center text-sm">
            <input type="checkbox" className="mr-2" />
            Keep me logged in
          </label>
          <a href="#" className="text-xs text-gray-400 hover:underline">
            forgot password
          </a>
        </div>

        <button
          className="w-full bg-yellow-500 text-white py-2 rounded hover:bg-yellow-600"
          onClick={handleLogin}
        >
          LOG IN
        </button>
      </div>

      {/* Botón REGISTER */}
      <div className="w-full max-w-xs mx-8 text-sm text-center">
        <p className="text-white font-holtwood mb-1 ml-10 inline-block">NEED HELP?</p>
        <p className="inline-block">
          <span className="text-black font-holtwood">YOU ARE NOT A MEMBER? </span>
          <button
            className="ml-1 px-3 py-1 bg-yellow-500 text-white font-holtwood rounded hover:bg-yellow-600 transition duration-300"
            onClick={() => navigate("/register")}
          >
            REGISTER
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;
