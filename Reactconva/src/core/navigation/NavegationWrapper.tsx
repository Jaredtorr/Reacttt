import { createBrowserRouter } from "react-router";
import Evidences from "../../features/dashboard/presentation/pages/evidences";
import Login from "../../features/dashboard/presentation/pages/login";
import Tutorados from "../../features/dashboard/presentation/pages/tutorados";
import Home from "../../features/dashboard/presentation/pages/home";
import GestionDocentes from "../../features/dashboard/presentation/pages/gestiondocentes";
import GenerarPermiso from "../../features/dashboard/presentation/pages/generarpermiso";
import Permisos from "../../features/dashboard/presentation/pages/permisos";
import Register from "../../features/dashboard/presentation/pages/register";

export const navigationWrapper = createBrowserRouter([
    {
        path: "/",
        element: <Login viewModel={Login} />,
    },
     {
        path: "/Evidences",
        element: <Evidences viewModel={Evidences} />,
    },
     {
        path: "/Tutorados",
        element: <Tutorados viewModel={Tutorados} />,
    },
     {
        path: "/Home",
        element: <Home viewModel={Home} />,
    },
     {
        path: "/GestionDocentes",
        element: <GestionDocentes viewModel={GestionDocentes} />,
    },
      {
        path: "/GenerarPermiso",
        element: <GenerarPermiso viewModel={GenerarPermiso} />,
    },
      {
        path: "/Permisos",
        element: <Permisos viewModel={Permisos} />,
    },
     {
        path: "/Register",
        element: <Register viewModel={Register} />,
    }

  ]);