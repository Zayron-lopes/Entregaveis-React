import { Link } from 'react-router-dom'

function NaoEncontrada() {
  return (
    <section className="rounded-lg bg-white p-8 text-center shadow">
      <h1 className="mb-2 text-4xl font-bold text-gray-900">404</h1>
      <p className="mb-4 text-gray-600">Página não encontrada.</p>
      <Link to="/" className="font-medium text-indigo-600 hover:underline">
        Ir para a Home
      </Link>
    </section>
  )
}

export default NaoEncontrada
