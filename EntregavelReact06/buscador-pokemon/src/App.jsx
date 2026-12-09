
import { useEffect, useState } from 'react'
import { buscarPokemon } from './services/pokemonApi'
import PokemonCard from './components/PokemonCard'

function App() {
  const [pokemon, setPokemon] = useState('')
  const [resultado, setResultado] = useState(null)
  const [loading, setLoading] = useState(false)
  const [erro, setErro] = useState('')

  useEffect(() => {
  async function carregarPokemonInicial() {
    setLoading(true)

    try {
      const dados = await buscarPokemon('pikachu')
      setResultado(dados)
    } catch (error) {
      setErro('Não foi possível carregar o Pokémon inicial.')
    } finally {
      setLoading(false)
    }
  }

  carregarPokemonInicial()
}, [])

  async function handleSearch(event) {
    event.preventDefault()

    if (!pokemon.trim()) {
      setErro('Digite o nome ou número de um Pokémon.')
      setResultado(null)
      return
    }

    setLoading(true)
    setErro('')
    setResultado(null)

    try {
      const dados = await buscarPokemon(pokemon)
      setResultado(dados)
    } catch (error) {
      setErro(
        error.message === 'PokemonNotFound'
          ? 'Pokémon não encontrado. Verifique o nome ou número digitado.'
          : error.message
      )
    } finally {
      setLoading(false)
    }
  }

  function limparBusca() {
    setPokemon('')
    setResultado(null)
    setErro('')
  }

  return (
    <main className="min-h-screen bg-zinc-950 text-white">

      <header className="border-b border-zinc-800 bg-zinc-900">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <h1 className="text-2xl font-black">
            POKE<span className="text-purple-500">DEX</span>
          </h1>

          <span className="text-sm text-purple-400">
            Pokémon Explorer
          </span>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-6 py-16">

        <div className="mb-12 text-center">
          <p className="mb-4 font-semibold uppercase tracking-widest text-purple-500">
            Explore o universo Pokémon
          </p>

          <h2 className="text-4xl font-black sm:text-6xl">
            Encontre seu
            <span className="block text-purple-500">
              Pokémon favorito.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-zinc-400">
            Pesquise pelo nome ou número e descubra informações,
            características e habilidades de cada Pokémon.
          </p>
        </div>

        <form
          onSubmit={handleSearch}
          className="mx-auto flex max-w-2xl flex-col gap-3 sm:flex-row"
        >
          <input
            type="text"
            value={pokemon}
            onChange={(event) => setPokemon(event.target.value)}
            placeholder="Ex: pikachu ou 25"
            className="min-w-0 flex-1 rounded-xl border border-zinc-700 bg-zinc-900 px-5 py-4 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
          />

          <button
            type="submit"
            disabled={loading}
            className="rounded-xl bg-purple-600 px-8 py-4 font-bold transition hover:bg-purple-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? 'Pesquisando...' : 'Pesquisar'}
          </button>
        </form>

        {loading && (
          <div className="mt-16 text-center">
            <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-zinc-700 border-t-purple-500" />
            <p className="mt-4 text-purple-400">
              Procurando Pokémon...
            </p>
          </div>
        )}

        {erro && !loading && (
          <div className="mx-auto mt-12 max-w-xl rounded-2xl border border-red-500/30 bg-red-500/10 p-8 text-center">
            <p className="text-3xl">😕</p>

            <h3 className="mt-3 text-xl font-bold text-white">
              Ops! Algo aconteceu.
            </h3>

            <p className="mt-3 text-red-300">
              {erro}
            </p>

            <button
              onClick={limparBusca}
              className="mt-6 rounded-lg bg-purple-600 px-6 py-3 font-bold hover:bg-purple-500"
            >
              Limpar busca
            </button>
          </div>
        )}

        {resultado && !loading && (
          <div>
            <PokemonCard pokemon={resultado} />

            <div className="mt-6 text-center">
              <button
                onClick={limparBusca}
                className="rounded-xl border border-purple-500 px-6 py-3 font-bold text-purple-400 transition hover:bg-purple-500 hover:text-white"
              >
                Limpar pesquisa
              </button>
            </div>
          </div>
        )}

        {!resultado && !loading && !erro && (
          <div className="mt-20 text-center">
            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border border-purple-500/30 bg-purple-500/10 text-4xl">
              ⚡
            </div>

            <h3 className="text-xl font-bold">
              Sua próxima descoberta começa aqui!
            </h3>

            <p className="mt-3 text-zinc-500">
              Digite um Pokémon para começar sua busca.
            </p>
          </div>
        )}

      </section>

      <footer className="border-t border-zinc-800 py-6 text-center text-sm text-zinc-500">
        Pokédex Explorer © 2026 · React + Tailwind CSS + PokeAPI
      </footer>

    </main>
  )
}

export default App
