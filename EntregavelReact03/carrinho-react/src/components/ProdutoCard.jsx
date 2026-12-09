import { useEffect, useState } from 'react'
import Button from './Button'
import { formatarPreco } from '../utils/formatar'

function ProdutoCard({ produto, onAdicionar }) {
  // Estado local só para o feedback visual do botão
  const [adicionado, setAdicionado] = useState(false)

  // Volta o botão ao normal depois de 1,2 s. O return limpa o timer se o componente sumir.
  useEffect(() => {
    if (!adicionado) return
    const timer = setTimeout(() => setAdicionado(false), 1200)
    return () => clearTimeout(timer)
  }, [adicionado])

  function handleAdicionar() {
    onAdicionar(produto)
    setAdicionado(true)
  }

  return (
    <div className="flex flex-col justify-between rounded-lg bg-white p-4 shadow transition hover:shadow-md">
      <div className="mb-3">
        <h3 className="font-semibold text-gray-900">{produto.nome}</h3>
        <p className="text-lg text-gray-600">{formatarPreco(produto.preco)}</p>
      </div>
      <Button variant={adicionado ? 'success' : 'primary'} onClick={handleAdicionar} fullWidth>
        {adicionado ? '✓ Adicionado!' : 'Adicionar'}
      </Button>
    </div>
  )
}

export default ProdutoCard
