
export default function Formacao() {
  return (
    <section
      id="formacao"
      className="section section--alt"
    >
      <div className="container">

        {/* Cabeçalho */}
        <span className="eyebrow">
          TRAJETÓRIA
        </span>

        <h2 className="section__title">
          Formação e cursos
        </h2>

        {/* Linha do tempo */}
        <div className="timeline">

          <article>
            <span className="timeline__date">
              Em andamento
            </span>

            <div>
              <h3>Engenharia de Computação</h3>

              <p>Formação acadêmica</p>

              <small>
                Estudos em computação, programação e
                desenvolvimento de soluções.
              </small>
            </div>
          </article>

          <article>
            <span className="timeline__date">
              2026
            </span>

            <div>
              <h3>
                Cursos de tecnologia e programação
              </h3>

              <p>
                Coursera e estudos complementares
              </p>

              <small>
                Aprendizado contínuo em desenvolvimento
                web, Python e design.
              </small>
            </div>
          </article>

        </div>
      </div>
    </section>
  );
}
