import { useState } from 'react'
import Button from './Button'

// Parte 1: contador com useState.
// useState devolve [valor, funcaoQueAtualiza]. Quando a função é chamada,
// o React guarda o novo valor e executa este componente DE NOVO (re-renderização).
function Contador() {
  const [contagem, setContagem] = useState(0)

  // Abra o console (F12): a cada clique aparece uma nova linha, mostrando a re-renderização.
  console.log('Contador renderizou. contagem =', contagem)

  return (
    <div className="rounded-lg bg-white p-5 shadow">
      <p className="mb-3 text-gray-600">
        Valor atual: <span className="text-3xl font-bold text-gray-900">{contagem}</span>
      </p>
      <div className="flex gap-2">
        {/* setContagem((c) => c + 1) usa o valor mais recente do estado */}
        <Button variant="danger" onClick={() => setContagem((c) => c - 1)}>- 1</Button>
        <Button variant="secondary" onClick={() => setContagem(0)}>Zerar</Button>
        <Button onClick={() => setContagem((c) => c + 1)}>+ 1</Button>
      </div>
    </div>
  )
}

export default Contador
