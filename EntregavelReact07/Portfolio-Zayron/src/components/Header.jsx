
import { Link } from "react-router-dom";
import { useTheme } from "../contexts/ThemeContext.jsx";

export default function Header({ nome }) {
  const { tema, alternarTema } = useTheme();

  return (
    <header className="header">
      <div className="container header__inner">

        {/* Logo */}
        <Link to="/" className="logo">
          {nome}
        </Link>

        {/* Menu de navegação */}
        <nav
          className="nav"
          aria-label="Navegação principal"
        >
          <Link to="/">Início</Link>
          <Link to="/projetos">Projetos</Link>
          <Link to="/formacao">Formação e Contato</Link>
        </nav>

        {/* Botão de tema */}
        <button
          type="button"
          onClick={alternarTema}
          className="btn btn--primary"
          aria-label="Alternar tema"
        >
          {tema === "light"
            ? "🌙 Modo escuro"
            : "☀️ Modo claro"}
        </button>

        {/* Botão de contato */}
        <Link
          className="btn btn--primary header__cta"
          to="/formacao"
        >
          Fale comigo
        </Link>

      </div>
    </header>
  );
}
