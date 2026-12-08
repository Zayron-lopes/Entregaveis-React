// Recebe um array de strings via props e renderiza uma <ul> com .map()
function Lista({ itens }) {
  return (
    <ul>
      {itens.map((item) => (
        // key precisa ser única entre os irmãos; aqui o próprio texto serve
        // porque os itens não se repetem. Se houvesse repetição, use um id.
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

export default Lista
