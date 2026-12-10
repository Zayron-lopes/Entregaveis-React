
import Hero from "../components/Hero.jsx";
import Sobre from "../components/Sobre.jsx";
import Tecnologias from "../components/Tecnologias.jsx";
import GitHubRepos from "../components/GitHubRepos.jsx";
import Button from "../components/Button.jsx";
import Card from "../components/Card.jsx";

import {
  projetos,
  certificados,
  tecnologias,
} from "../data.js";

export default function Home() {
  return (
    <>
      {/* Apresentação inicial */}
      <Hero />

      {/* Estatísticas do portfólio */}
      <section
        className="container stats"
        aria-label="Resumo do portfólio"
      >
        <div className="stat">
          <strong>{projetos.length}</strong>
          <span>Projetos</span>
        </div>

        <div className="stat">
          <strong>{certificados.length}</strong>
          <span>Certificados</span>
        </div>

        <div className="stat">
          <strong>{tecnologias.length}</strong>
          <span>Tecnologias</span>
        </div>
      </section>

      {/* Seções principais */}
      <Sobre />
      <Tecnologias />

      {/* Integração com a API do GitHub */}
      <GitHubRepos />

      {/* Teste dos componentes reutilizáveis */}
      <section className="container py-10 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-xl">
        <h2 className="text-3xl font-bold mb-6">
          Testando componentes reutilizáveis
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card
            titulo="Componente Card"
            descricao="Este cartão foi criado para ser reutilizado em diferentes partes do projeto."
          >
            <Button
              onClick={() =>
                alert("Componente Button funcionando!")
              }
            >
              Testar botão
            </Button>
          </Card>

          <Card
            titulo="Tecnologias utilizadas"
            descricao="React, JavaScript, Tailwind CSS e Context API."
          >
            <Button variant="secondary">
              Conhecer tecnologias
            </Button>
          </Card>
        </div>
      </section>
    </>
  );
}
