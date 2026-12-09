
function PokemonCard({ pokemon }) {
  return (
    <article className="mx-auto mt-12 w-full max-w-md overflow-hidden rounded-3xl border border-purple-500/30 bg-zinc-900 shadow-2xl shadow-purple-950/30">

      <div className="bg-gradient-to-br from-purple-700 to-purple-950 p-8 text-center">

        <p className="text-sm font-bold uppercase tracking-widest text-purple-200">
          Pokémon #{String(pokemon.id).padStart(3, '0')}
        </p>

        {pokemon.imagem ? (
          <img
            src={pokemon.imagem}
            alt={pokemon.nome}
            className="mx-auto mt-4 h-52 w-52 object-contain drop-shadow-xl"
          />
        ) : (
          <div className="flex h-52 items-center justify-center text-white">
            Imagem indisponível
          </div>
        )}

        <h2 className="mt-3 text-3xl font-black capitalize text-white">
          {pokemon.nome}
        </h2>

        <div className="mt-4 flex justify-center gap-2">
          {pokemon.tipos.map((tipo) => (
            <span
              key={tipo}
              className="rounded-full bg-white/20 px-4 py-2 text-sm font-bold capitalize text-white"
            >
              {tipo}
            </span>
          ))}
        </div>

      </div>

      <div className="grid grid-cols-2 gap-4 p-6">

        <div className="rounded-xl bg-zinc-800 p-4 text-center">
          <p className="text-sm text-zinc-400">Altura</p>
          <p className="mt-1 text-xl font-bold text-purple-400">
            {pokemon.altura} m
          </p>
        </div>

        <div className="rounded-xl bg-zinc-800 p-4 text-center">
          <p className="text-sm text-zinc-400">Peso</p>
          <p className="mt-1 text-xl font-bold text-purple-400">
            {pokemon.peso} kg
          </p>
        </div>

        <div className="col-span-2 rounded-xl bg-zinc-800 p-4 text-center">
          <p className="text-sm text-zinc-400">Experiência base</p>
          <p className="mt-1 text-xl font-bold text-purple-400">
            {pokemon.experiencia ?? 'Não disponível'}
          </p>
        </div>

      </div>

      <div className="px-6 pb-6">
        <h3 className="mb-3 font-bold text-white">Habilidades</h3>

        <div className="flex flex-wrap gap-2">
          {pokemon.habilidades.map((habilidade) => (
            <span
              key={habilidade}
              className="rounded-lg border border-purple-500/30 px-3 py-2 text-sm capitalize text-purple-300"
            >
              {habilidade.replace('-', ' ')}
            </span>
          ))}
        </div>
      </div>

    </article>
  )
}

export default PokemonCard
