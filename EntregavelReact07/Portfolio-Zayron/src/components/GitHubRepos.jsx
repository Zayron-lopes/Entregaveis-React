import { useEffect, useState } from "react";

import {
  buscarPerfilGitHub,
  buscarRepositoriosGitHub,
} from "../services/api.js";

const USUARIO_GITHUB = "Zayron-lopes";

export default function GitHubRepos() {
  const [perfil, setPerfil] = useState(null);
  const [repositorios, setRepositorios] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    async function carregarDados() {
      try {
        setCarregando(true);
        setErro("");

        const [dadosPerfil, dadosRepositorios] = await Promise.all([
          buscarPerfilGitHub(USUARIO_GITHUB),
          buscarRepositoriosGitHub(USUARIO_GITHUB),
        ]);

        setPerfil(dadosPerfil);
        setRepositorios(dadosRepositorios);
      } catch (erro) {
        console.error("Erro ao carregar GitHub:", erro);
        setErro(erro.message);
      } finally {
        setCarregando(false);
      }
    }

    carregarDados();
  }, []);

  if (carregando) {
    return (
      <section className="container py-10">
        <p className="text-center p-6">
          Carregando projetos do GitHub...
        </p>
      </section>
    );
  }

  if (erro) {
    return (
      <section className="container py-10" id="github">
        <h2 className="text-3xl font-bold mb-6">
          Meus projetos no GitHub
        </h2>

        <p className="text-center p-6 text-red-500">
          {erro}
        </p>
      </section>
    );
  }

  return (
    <section className="container py-10" id="github">
      <h2 className="text-3xl font-bold mb-6">
        Meus projetos no GitHub
      </h2>

      {perfil && (
        <div className="flex items-center gap-4 mb-8">
          <img
            src={perfil.avatar_url}
            alt={`Foto de ${perfil.login}`}
            className="w-16 h-16 rounded-full"
          />

          <div>
            <h3 className="font-bold text-xl">
              {perfil.name || perfil.login}
            </h3>

            <p className="text-sm">
              {perfil.public_repos} repositórios públicos
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {repositorios.map((repositorio) => (
          <article
            key={repositorio.id}
            className="border rounded-xl p-5 shadow-sm"
          >
            <h3 className="font-bold text-lg mb-2">
              {repositorio.name}
            </h3>

            <p className="text-sm mb-4">
              {repositorio.description || "Sem descrição disponível."}
            </p>

            <p className="text-sm mb-4">
              Linguagem: {repositorio.language || "Não informada"}
            </p>

            <a
              href={repositorio.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 font-semibold hover:underline"
            >
              Ver no GitHub
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}