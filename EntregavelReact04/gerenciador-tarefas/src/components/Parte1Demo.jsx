import { useState } from 'react'

function BotaoCurtir({ onCurtir }) {
  
  return (
    <button
      type="button"
      onClick={onCurtir}
      className="rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-300"
    >
      Curtir 👍
    </button>
  )
}

function PlacarCurtidas({ curtidas }) {
  
  return (
    <p className="text-gray-600">
      Total de curtidas: <span className="text-2xl font-bold text-gray-900">{curtidas}</span>
    </p>
  )
}

function Parte1Demo() {
  const [curtidas, setCurtidas] = useState(0)

  return (
    <div className="flex items-center justify-between gap-4 rounded-lg bg-white p-5 shadow">
      <BotaoCurtir onCurtir={() => setCurtidas((c) => c + 1)} />
      <PlacarCurtidas curtidas={curtidas} />
    </div>
  )
}

export default Parte1Demo
