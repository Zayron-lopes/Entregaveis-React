
import { certificados } from "../data.js";

export default function Certificados() {
  return (
    <section
      id="certificados"
      className="section"
    >
      <div className="container">

        {/* Cabeçalho */}
        <span className="eyebrow">
          APRENDIZADO CONTÍNUO
        </span>

        <h2 className="section__title">
          Certificados
        </h2>

        {/* Lista de certificados */}
        <div className="certs">
          {certificados.map((certificado, indice) => (
            <article
              key={certificado.titulo || indice}
              className="cert"
            >

              <span className="cert__icon">
                ▣
              </span>

              <strong>
                {certificado.titulo}
              </strong>

              <span>
                {certificado.instituicao} · {certificado.ano}
              </span>

              <a
                href={certificado.link}
                target="_blank"
                rel="noreferrer"
              >
                Ver credencial ↗
              </a>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
