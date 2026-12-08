// Card da semana anterior, refatorado: o CSS tradicional saiu
// e as classes do Tailwind passaram a ficar direto no JSX.
// "children" permite colocar qualquer conteúdo extra dentro do card (Badge, Button...).
function Card({ titulo, descricao, children }) {
  return (
    <div className="mb-4 rounded-lg bg-white p-5 shadow transition hover:shadow-md">
      <h2 className="mb-2 text-xl font-semibold text-gray-900">{titulo}</h2>
      <p className="text-gray-600">{descricao}</p>
      {children && <div className="mt-3 flex flex-wrap items-center gap-2">{children}</div>}
    </div>
  )
}

export default Card
