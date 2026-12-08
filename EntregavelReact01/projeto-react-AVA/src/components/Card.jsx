// Recebe os dados via props e usa desestruturação: { titulo, descricao }
function Card({ titulo, descricao }) {
  return (
    <div className="card">
      <h2>{titulo}</h2>
      <p>{descricao}</p>
    </div>
  )
}

export default Card
