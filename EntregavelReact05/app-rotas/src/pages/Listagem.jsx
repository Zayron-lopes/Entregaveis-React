import { Link } from 'react-router-dom'
import { cursos } from '../data/cursos'
import NivelBadge from '../components/NivelBadge'

function Listagem() {
  return (
    <section>
      <h1 className="mb-6 text-3xl font-bold text-gray-900">Cursos</h1>

      {/* Responsivo: 1 coluna no celular, 2 em telas médias, 3 em telas grandes */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cursos.map((curso) => (
          <article
            key={curso.id}
            className="flex flex-col justify-between rounded-lg bg-white p-5 shadow transition hover:shadow-md"
          >
            <div>
              <NivelBadge nivel={curso.nivel} />
              <h2 className="mb-1 mt-2 text-lg font-semibold text-gray-900">{curso.titulo}</h2>
              <p className="text-sm text-gray-600">{curso.duracao}</p>
            </div>
            {/* O id vai na URL: /item/3 */}
            <Link
              to={`/item/${curso.id}`}
              className="mt-4 inline-block text-sm font-medium text-indigo-600 hover:text-indigo-800 hover:underline"
            >
              Ver detalhes →
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Listagem
