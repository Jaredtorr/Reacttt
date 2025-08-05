import Header from "../../../shared/components/header";
import Menu from "../../../shared/components/menu";
import Card from "../../../shared/components/card";

function Home() {
  return (
    <>
      <Header />
      <Menu />
      
      {/* Contenedor principal */}
      <main className="mx-auto px-4 pt-6 pb-6 max-w-7xl">
        {/* Contenedor del título y fecha */}
        <div className="mb-6 ml-[12%] relative">
          <h1 className="text-2xl font-bold">Bienvenido Ali</h1>
          <span className="absolute left-245 bottom-0 text-sm text-gray-500">
            Jueves 26 de Junio
          </span>
        </div>

        {/* Contenedor de la tarjeta más abajo y más a la derecha */}
        <div className="flex justify-center mt-[300px]">
          <div className="w-full max-w-4xl ml-29"> {/* 👈 desplazamiento a la derecha */}
            <Card />
          </div>
        </div>
      </main>
    </>
  );
}

export default Home;
