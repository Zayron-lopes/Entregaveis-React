const API_URL = "https://api.github.com";

async function requisicaoGitHub(endpoint) {
  const resposta = await fetch(`${API_URL}${endpoint}`, {
    headers: {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
    },
  });

  if (!resposta.ok) {
    const dadosErro = await resposta.json().catch(() => ({}));

    if (
      resposta.status === 403 &&
      resposta.headers.get("X-RateLimit-Remaining") === "0"
    ) {
      throw new Error(
        "O limite de consultas ao GitHub foi atingido. Aguarde um pouco e tente novamente."
      );
    }

    throw new Error(
      dadosErro.message || `Erro na API do GitHub: ${resposta.status}`
    );
  }

  return resposta.json();
}

// Busca os dados do perfil
export async function buscarPerfilGitHub(usuario) {
  return requisicaoGitHub(`/users/${usuario}`);
}

// Busca os repositórios públicos
export async function buscarRepositoriosGitHub(usuario) {
  return requisicaoGitHub(
    `/users/${usuario}/repos?sort=updated&per_page=6`
  );
}