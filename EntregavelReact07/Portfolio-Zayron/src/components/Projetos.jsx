
import { projetos } from "../data.js";

export default function Projetos() {
  return (
    <section id="projetos" className="section">
      <div className="container">

        {/* Cabeçalho */}
        <span className="eyebrow">
          PORTFÓLIO
        </span>

        <h2 className="section__title">
          Projetos
        </h2>

        {/* Lista de projetos */}
        <div className="projects">
          {projetos.map((projeto, indice) => (
            <article
              key={projeto.nome}
              className={`project project--${indice % 2}`}
            >

              {/* Imagem ou prévia */}
              <div className="project__visual">
                {projeto.imagem ? (
                  <img
                    src={`/${projeto.imagem}`}
                    alt={`Prévia do projeto ${projeto.nome}`}
                    loading="lazy"
                  />
                ) : (
                  <div className="project__mock">
                    <span />
                    <span />
                    <span />
                    <span />
                  </div>
                )}
              </div>

              {/* Informações */}
              <div className="project__info">

                <div className="project__meta">
                  <span>
                    {String(indice + 1).padStart(2, "0")}
                  </span>

                  <span className="badge">
                    {projeto.emAndamento
                      ? "Em desenvolvimento"
                      : "Concluído"}
                  </span>

                  <span>2026</span>
                </div>

                <h3>{projeto.nome}</h3>

                <p>{projeto.descricao}</p>

                {/* Características */}
                <ul className="project__checks">
                  <li>
                    Funcionalidade principal do projeto
                  </li>
                  <li>
                    Desenvolvimento e aprendizado prático
                  </li>
                </ul>

                {/* Tecnologias utilizadas */}
                <ul className="chips chips--small">
                  {projeto.tecnologias.map((tecnologia) => (
                    <li className="chip" key={tecnologia}>
                      {tecnologia}
                    </li>
                  ))}
                </ul>

                {/* Links */}
                <div className="card__links">
                  {projeto.link && projeto.link !== "#" && (
                    <a
                      className="btn btn--primary"
                      href={projeto.link}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Ver projeto ↗
                    </a>
                  )}

                  {projeto.repo && projeto.repo !== "#" && (
                    <a
                      className="btn"
                      href={projeto.repo}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Código ↗
                    </a>
                  )}
                </div>

              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
