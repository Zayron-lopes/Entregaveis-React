import { Link, useParams } from 'react-router-dom'
import { cursos } from '../data/cursos'
import NivelBadge from '../components/NivelBadge'

function Detalhes() {
  // PARTE 3: useParams devolve um objeto com os parâmetros da URL.
  // Para a rota "item/:id", em /item/3 temos { id: '3' }.
  // Atenção: o valor chega SEMPRE como texto (string), mesmo sendo um número.
  const { id } = useParams()

  // Os ids dos dados são números, então comparamos como texto
  const curso = cursos.find((c) => String(c.id) === id)

  if (!curso) {
    return (
      <section className="rounded-lg bg-white p-8 text-center shadow">
        <h1 className="mb-2 text-2xl font-bold text-gray-900">Curso não encontrado</h1>
        <p className="mb-4 text-gray-600">
          Não existe curso com o ID <code className="rounded bg-gray-100 px-1">{id}</code>.
        </p>
        <Link to="/itens" className="font-medium text-indigo-600 hover:underline">
          ← Voltar para a listagem
        </Link>
      </section>
    )
  }

  return (
    <section className="rounded-lg bg-white p-6 shadow sm:p-8">
      <Link to="/itens" className="text-sm font-medium text-indigo-600 hover:underline">
        ← Voltar para a listagem
      </Link>

      <div className="mt-4">
        <NivelBadge nivel={curso.nivel} />
        <h1 className="mb-2 mt-2 text-3xl font-bold text-gray-900">{curso.titulo}</h1>
        <p className="mb-4 text-gray-600">Duração: {curso.duracao}</p>
        <p className="mb-6 text-gray-800">{curso.descricao}</p>
      </div>

      {/* ID capturado da URL, exibido na tela */}
      <p className="rounded-lg bg-indigo-50 px-4 py-3 text-sm text-indigo-900">
        ID capturado da URL com <code className="font-semibold">useParams</code>:{' '}
        <strong>{id}</strong>
      </p>
    </section>
  )
}

export default Detalhes
