
import { perfil } from "../data.js";

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="container hero__inner">

        {/* Conteúdo da apresentação */}
        <div className="hero__content">

          <span className="availability">
            <i />
            Disponível para estágio e oportunidades
          </span>

          <h1>{perfil.nome}</h1>

          <h2>{perfil.titulo}</h2>

          <p>{perfil.resumo}</p>

          <p className="location">
            ⌖ São Luís, MA
          </p>

          {/* Botões de ação */}
          <div className="hero__acoes">
            <a
              className="btn btn--primary"
              href="#projetos"
            >
              Ver projetos
            </a>

            <a
              className="btn btn--text"
              href="/curriculo.pdf"
              target="_blank"
              rel="noreferrer"
            >
              ⇩ Baixar currículo
            </a>
          </div>

          {/* Redes sociais */}
          <div className="social">
            <a
              href={perfil.contato.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            {perfil.contato.linkedin !== "sem link" && (
              <a
                href={perfil.contato.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>
            )}

            <a href={`mailto:${perfil.contato.email}`}>
              E-mail ↗
            </a>
          </div>
        </div>

        {/* Foto de perfil */}
        <div className="hero__photo-wrap">
          <img
            className="hero__photo"
            src="/foto-perfil.JPG"
            alt={`Foto de ${perfil.nome}`}
            onError={(e) => {
              e.currentTarget.style.display = "none";
              e.currentTarget.nextElementSibling.style.display = "grid";
            }}
          />

          <div className="hero__photo-placeholder">
            Sua foto
            <br />
            aqui
          </div>
        </div>

      </div>
    </section>
  );
}
