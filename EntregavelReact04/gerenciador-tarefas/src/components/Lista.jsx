function Lista({ tarefas, onAlternar, onRemover }) {
  if (tarefas.length === 0) {
    return (
      <p className="rounded-lg bg-white p-5 text-center text-gray-500 shadow">
        Nenhuma tarefa ainda. Adicione a primeira acima.
      </p>
    )
  }

  return (
    <ul className="divide-y divide-gray-200 rounded-lg bg-white shadow">
      {tarefas.map((tarefa) => (
        <li key={tarefa.id} className="flex items-center justify-between gap-3 p-4">
          <label className="flex flex-1 cursor-pointer items-center gap-3">
            <input
              type="checkbox"
              checked={tarefa.concluida}
              onChange={() => onAlternar(tarefa.id)}
              className="h-5 w-5 accent-indigo-600"
            />
            <span className={tarefa.concluida ? 'text-gray-400 line-through' : 'text-gray-800'}>
              {tarefa.texto}
            </span>
          </label>
          <button
            type="button"
            onClick={() => onRemover(tarefa.id)}
            className="rounded-lg bg-red-600 px-3 py-1 text-sm font-medium text-white transition hover:bg-red-700 focus:outline-none focus:ring-4 focus:ring-red-300"
          >
            Remover
          </button>
        </li>
      ))}
    </ul>
  )
}

export default Lista
