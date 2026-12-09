import Button from './Button'
import { formatarPreco } from '../utils/formatar'

function Carrinho({ itens, total, onAumentar, onDiminuir, onRemover, onLimpar }) {
  return (
    <div className="rounded-lg bg-white p-5 shadow">
      <h2 className="mb-3 text-xl font-semibold text-gray-900">Seu carrinho</h2>

      {itens.length === 0 ? (
        <p className="text-gray-500">O carrinho está vazio. Adicione um produto.</p>
      ) : (
        <>
          <ul className="divide-y divide-gray-200">
            {itens.map((item) => (
              <li key={item.id} className="py-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-medium text-gray-900">{item.nome}</p>
                    <p className="text-sm text-gray-500">
                      {formatarPreco(item.preco)} x {item.quantidade}
                    </p>
                  </div>
                  <p className="font-semibold text-gray-900">
                    {formatarPreco(item.preco * item.quantidade)}
                  </p>
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <Button variant="secondary" size="sm" onClick={() => onDiminuir(item.id)}>-</Button>
                  <span className="w-6 text-center">{item.quantidade}</span>
                  <Button variant="secondary" size="sm" onClick={() => onAumentar(item)}>+</Button>
                  <Button variant="danger" size="sm" onClick={() => onRemover(item.id)}>Remover</Button>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex items-center justify-between border-t border-gray-200 pt-4">
            <span className="text-lg font-semibold text-gray-700">Total</span>
            <span className="text-2xl font-bold text-gray-900">{formatarPreco(total)}</span>
          </div>

          <div className="mt-3">
            <Button variant="secondary" size="sm" onClick={onLimpar}>Esvaziar carrinho</Button>
          </div>
        </>
      )}
    </div>
  )
}

export default Carrinho
