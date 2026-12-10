
import { tecnologias } from "../data.js";

export default function Tecnologias() {
  return (
    <section
      id="tecnologias"
      className="section section--alt"
    >
      <div className="container">

        {/* Título da seção */}
        <span className="eyebrow">
          STACK
        </span>

        <h2 className="section__title">
          Tecnologias
        </h2>

        {/* Lista de tecnologias */}
        <div className="tech-grid">
          {tecnologias.map((tecnologia) => (
            <article
              className="tech-card"
              key={tecnologia.nome}
            >

              <div className="tech-card__head">
                <span className="tech-icon">
                  {tecnologia.sigla}
                </span>

                <div>
                  <h3>{tecnologia.nome}</h3>
                  <small>{tecnologia.tipo}</small>
                </div>
              </div>

              <p>
                {tecnologia.descricao}
              </p>

              {/* Barra de nível */}
              <div className="level">
                <span
                  style={{
                    width: `${tecnologia.nivel}%`,
                  }}
                />
              </div>

              <small className="level-label">
                {tecnologia.nivelTexto}
              </small>

            </article>
          ))}
        </div>

        {/* Observação */}
        <p className="stack-note">
          Níveis indicam minha percepção atual de
          experiência e estão em constante evolução.
        </p>

      </div>
    </section>
  );
}
