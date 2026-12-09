import { useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Contador from './components/Contador'
import ProdutoCard from './components/ProdutoCard'
import Carrinho from './components/Carrinho'
import Checkout from './components/Checkout'
import Alert from './components/Alert'
import { produtos } from './data/produtos'
import { formatarPreco } from './utils/formatar'

function App() {
  const [carrinho, setCarrinho] = useState([])
  const [pedido, setPedido] = useState(null) // guarda o pedido finalizado, para mostrar o Alert

  // Valores DERIVADOS do estado: são calculados a cada render, sem precisar de useState próprio
  const total = carrinho.reduce((soma, item) => soma + item.preco * item.quantidade, 0)
  const quantidadeItens = carrinho.reduce((soma, item) => soma + item.quantidade, 0)

  // Adiciona um produto. Nenhuma função aqui altera o array original: todas criam um novo.
  function adicionar(produto) {
    setPedido(null)
    setCarrinho((atual) => {
      const existente = atual.find((item) => item.id === produto.id)

      if (existente) {
        // Já está no carrinho: copia o item com {...item} e muda só a quantidade
        return atual.map((item) =>
          item.id === produto.id ? { ...item, quantidade: item.quantidade + 1 } : item,
        )
      }
      // Produto novo: copia o array com [...atual] e coloca o novo item no fim
      return [...atual, { ...produto, quantidade: 1 }]
    })
  }

  // Tira 1 unidade; se a quantidade chegar a 0, o item sai do carrinho
  function diminuir(id) {
    setCarrinho((atual) =>
      atual
        .map((item) => (item.id === id ? { ...item, quantidade: item.quantidade - 1 } : item))
        .filter((item) => item.quantidade > 0),
    )
  }

  // Remove o item inteiro
  function remover(id) {
    setCarrinho((atual) => atual.filter((item) => item.id !== id))
  }

  function limpar() {
    setCarrinho([])
  }

  function finalizar(dados) {
    setPedido({ nome: dados.nome, total })
    setCarrinho([])
  }

  return (
    <div className="flex min-h-screen flex-col bg-gray-100 text-gray-800">
      <Header quantidadeItens={quantidadeItens} />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
        <section className="mb-10">
          <h2 className="mb-3 text-2xl font-bold text-gray-900">Parte 1: Contador</h2>
          <Contador />
        </section>

        <h2 className="mb-3 text-2xl font-bold text-gray-900">Parte 2: Loja</h2>

        {pedido && (
          <Alert variant="success" titulo="Compra finalizada!">
            Obrigado, {pedido.nome}! Seu pedido de {formatarPreco(pedido.total)} foi confirmado.
          </Alert>
        )}

        <div className="grid gap-6 lg:grid-cols-3">
          <section className="lg:col-span-2">
            <div className="grid gap-4 sm:grid-cols-2">
              {produtos.map((produto) => (
                <ProdutoCard key={produto.id} produto={produto} onAdicionar={adicionar} />
              ))}
            </div>
          </section>

          <aside className="space-y-6">
            <Carrinho
              itens={carrinho}
              total={total}
              onAumentar={adicionar}
              onDiminuir={diminuir}
              onRemover={remover}
              onLimpar={limpar}
            />
            <Checkout total={total} carrinhoVazio={carrinho.length === 0} onFinalizar={finalizar} />
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default App
