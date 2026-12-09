import { useEffect, useState } from 'react'
import Formulario from './components/Formulario'
import Lista from './components/Lista'
import Cronometro from './components/Cronometro'
import Parte1Demo from './components/Parte1Demo'

function App() {

  const [tarefas, setTarefas] = useState([])

  const pendentes = tarefas.filter((tarefa) => !tarefa.concluida).length


  useEffect(() => {
    if (pendentes === 0) {
      document.title = 'Nenhuma tarefa pendente'
    } else {
      document.title = `${pendentes} ${pendentes === 1 ? 'tarefa pendente' : 'tarefas pendentes'}`
    }
  }, [pendentes])


  function adicionarTarefa(texto) {
    const novaTarefa = { id: Date.now(), texto, concluida: false }
    setTarefas((atual) => [...atual, novaTarefa])
  }

  function alternarTarefa(id) {
    setTarefas((atual) =>
      atual.map((tarefa) =>
        tarefa.id === id ? { ...tarefa, concluida: !tarefa.concluida } : tarefa,
      ),
    )
  }

  function removerTarefa(id) {
    setTarefas((atual) => atual.filter((tarefa) => tarefa.id !== id))
  }

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800">
      <header className="bg-indigo-700 text-white">
        <div className="mx-auto flex max-w-2xl flex-wrap items-center justify-between gap-2 px-4 py-4">
          <h1 className="text-2xl font-bold">Gerenciador de Tarefas</h1>
          <Cronometro />
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-4 py-8">
        <section className="mb-10">
          <h2 className="mb-3 text-xl font-bold text-gray-900">Parte 1: estado compartilhado entre irmãos</h2>
          <Parte1Demo />
        </section>

        <section>
          <h2 className="mb-3 text-xl font-bold text-gray-900">Parte 2: tarefas</h2>
          <p className="mb-3 text-sm text-gray-600">
            Pendentes: <strong>{pendentes}</strong> de {tarefas.length}
          </p>

          <Formulario onAdicionar={adicionarTarefa} />
          <Lista tarefas={tarefas} onAlternar={alternarTarefa} onRemover={removerTarefa} />
        </section>
      </main>
    </div>
  )
}

export default App
