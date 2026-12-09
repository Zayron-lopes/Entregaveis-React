import { useState } from 'react'


function Formulario({ onAdicionar }) {
  const [texto, setTexto] = useState('')
  const [erro, setErro] = useState('')

  function handleSubmit(evento) {
    evento.preventDefault()

    if (texto.trim() === '') {
      setErro('Digite o nome da tarefa.')
      return
    }

    onAdicionar(texto.trim()) 
    setTexto('')
    setErro('')
  }

  const classeBorda = erro
    ? 'border-red-500 focus:ring-red-200'
    : 'border-gray-300 focus:border-indigo-500 focus:ring-indigo-200'

  return (
    <form onSubmit={handleSubmit} noValidate className="mb-6 rounded-lg bg-white p-5 shadow">
      <label htmlFor="tarefa" className="mb-1 block text-sm font-medium text-gray-700">
        Nova tarefa
      </label>
      <div className="flex gap-2">
        <input
          id="tarefa"
          type="text"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Ex.: estudar useEffect"
          className={`w-full rounded-lg border bg-white px-3 py-2 outline-none focus:ring-4 ${classeBorda}`}
        />
        <button
          type="submit"
          className="rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-300"
        >
          Adicionar
        </button>
      </div>
      {erro && <p className="mt-1 text-sm text-red-600">{erro}</p>}
    </form>
  )
}

export default Formulario
