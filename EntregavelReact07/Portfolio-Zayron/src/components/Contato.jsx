
import { perfil } from "../data.js";

export default function Contato() {
  const { email, github, linkedin } = perfil.contato;

  return (
    <section id="contato" className="section">
      <div className="container contato">

        {/* Cabeçalho */}
        <span className="eyebrow">
          CONTATO
        </span>

        <h2>
          Vamos trabalhar juntos?
        </h2>

        <p>
          Estou aberto a estágios, oportunidades
          e colaborações. Me envie uma mensagem!
        </p>

        {/* Links de contato */}
        <div className="contato__links">

          <a
            className="btn btn--light"
            href={`mailto:${email}`}
          >
            ✉ {email}
          </a>

          <a
            className="btn btn--outline-light"
            href={github}
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>

          {linkedin !== "sem link" && (
            <a
              className="btn btn--outline-light"
              href={linkedin}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
          )}

        </div>
      </div>
    </section>
  );
}
