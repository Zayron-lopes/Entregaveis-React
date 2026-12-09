function Header({ quantidadeItens }) {
  return (
    <header className="bg-indigo-700 text-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <h1 className="text-2xl font-bold">Loja React</h1>
        <span className="rounded-full bg-white/20 px-3 py-1 text-sm font-semibold">
          Carrinho: {quantidadeItens} {quantidadeItens === 1 ? 'item' : 'itens'}
        </span>
      </div>
    </header>
  )
}

export default Header
