
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

// Criação do contexto
const ThemeContext = createContext(null);

// Provedor do tema
export function ThemeProvider({ children }) {
  const [tema, setTema] = useState(() => {
    const temaSalvo = localStorage.getItem("tema");

    return temaSalvo || "light";
  });

  // Atualiza o tema global e salva a preferência
  useEffect(() => {
    document.documentElement.classList.toggle(
      "dark",
      tema === "dark"
    );

    localStorage.setItem("tema", tema);
  }, [tema]);

  // Alterna entre claro e escuro
  function alternarTema() {
    setTema((temaAtual) =>
      temaAtual === "light" ? "dark" : "light"
    );
  }

  return (
    <ThemeContext.Provider
      value={{
        tema,
        alternarTema,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

// Hook personalizado para acessar o contexto
export function useTheme() {
  const contexto = useContext(ThemeContext);

  if (!contexto) {
    throw new Error(
      "useTheme deve ser utilizado dentro de ThemeProvider."
    );
  }

  return contexto;
}
