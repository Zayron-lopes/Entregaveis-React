const cores = {
  Iniciante: 'bg-green-100 text-green-800',
  Intermediário: 'bg-yellow-100 text-yellow-800',
}

function NivelBadge({ nivel }) {
  const classeCor = cores[nivel] ?? 'bg-gray-100 text-gray-800'

  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${classeCor}`}>
      {nivel}
    </span>
  )
}

export default NivelBadge
