import { Link } from 'react-router-dom'

function Home() {
  return (
    <section className="rounded-lg bg-white p-8 text-center shadow sm:p-12">
      <h1 className="mb-3 text-3xl font-bold text-gray-900 sm:text-4xl">
        Bem-vindo ao Catálogo de Cursos
      </h1>
      <p className="mx-auto mb-6 max-w-xl text-gray-600">
        Navegue entre as páginas sem recarregar o navegador. Veja a lista de cursos e abra os
        detalhes de cada um.
      </p>
      {/* Link troca de rota sem recarregar a página (diferente de <a href>) */}
      <Link
        to="/itens"
        className="inline-block rounded-lg bg-indigo-600 px-6 py-3 font-medium text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-300"
      >
        Ver cursos
      </Link>
    </section>
  )
}

export default Home
