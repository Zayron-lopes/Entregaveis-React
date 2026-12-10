
import { perfil } from "../data.js";

export default function Sobre() {
  return (
    <section id="sobre" className="section">
      <div className="container sobre-layout">

        {/* Apresentação pessoal */}
        <div className="sobre-content">
          <span className="eyebrow">
            SOBRE MIM
          </span>

          <h2 className="section__title">
            Quem sou eu
          </h2>

          {perfil.sobre.map((paragrafo, indice) => (
            <p className="body-copy" key={indice}>
              {paragrafo}
            </p>
          ))}
        </div>

        {/* Tecnologias em estudo */}
        <aside className="currently">
          <span className="eyebrow">
            EM FOCO AGORA
          </span>

          <h3>
            Estudando atualmente
          </h3>

          <div className="chips">
            <span>JavaScript</span>
            <span>React</span>
            <span>Python</span>
          </div>

          <p>
            Aprendendo na prática, construindo projetos
            e registrando a evolução aqui.
          </p>
        </aside>

      </div>
    </section>
  );
}
