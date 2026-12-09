
const API_URL = 'https://pokeapi.co/api/v2/pokemon'

export async function buscarPokemon(nome) {
  try {
    const response = await fetch(`${API_URL}/${nome.toLowerCase().trim()}`)

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('PokemonNotFound')
      }

      throw new Error('Falha ao consultar a API.')
    }

    const data = await response.json()

    return {
      id: data.id,
      nome: data.name,
      imagem: data.sprites.other['official-artwork'].front_default,
      altura: data.height / 10,
      peso: data.weight / 10,
      experiencia: data.base_experience,
      tipos: data.types.map((item) => item.type.name),
      habilidades: data.abilities.map((item) => item.ability.name),
    }

  } catch (error) {
    if (error.message === 'PokemonNotFound') {
      throw error
    }

    throw new Error('Não foi possível conectar à PokeAPI. Verifique sua conexão.')
  }
}
