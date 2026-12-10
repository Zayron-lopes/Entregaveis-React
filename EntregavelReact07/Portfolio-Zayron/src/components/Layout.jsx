
import { Outlet } from "react-router-dom";
import Header from "./Header.jsx";
import { perfil } from "../data.js";

export default function Layout() {
  return (
    <>
      <Header nome={perfil.nome} />

      <main>
        <Outlet />
      </main>

      <footer className="footer">
        <div className="container">
          © {new Date().getFullYear()} {perfil.nome}
          Todos os direitos reservados.
        </div>
      </footer>
    </>
  );
}
