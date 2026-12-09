# 🔎 Buscador Pokémon

Aplicação desenvolvida em React que consome a PokeAPI para pesquisar e exibir informações sobre Pokémon.

## 🚀 Tecnologias utilizadas

- React
- JavaScript
- Vite
- Tailwind CSS
- PokeAPI

## ✨ Funcionalidades

- Busca de Pokémon pelo nome.
- Carregamento automático do Pikachu ao abrir a aplicação.
- Exibição de imagem, nome, tipos, altura, peso, experiência e habilidades.
- Indicador de carregamento.
- Tratamento de erros.
- Mensagem amigável quando o Pokémon não é encontrado.
- Botão para limpar a pesquisa.

## 🔗 API utilizada

[PokeAPI](https://pokeapi.co/)

## 💻 Como executar o projeto

1. Clone ou baixe este repositório.
2. Entre na pasta do projeto.
3. Instale as dependências:

```bash
npm install
```

4. Execute o projeto:

```bash
npm run dev
```

5. Abra no navegador o endereço apresentado no terminal.

## 📚 Reflexão sobre o desenvolvimento

### 1. Por que o useEffect é o local ideal para chamadas de API?

O useEffect permite executar efeitos colaterais depois que o componente é renderizado. Ele é útil para realizar chamadas de API, pois permite buscar dados externos sem executar essa operação diretamente durante a renderização do componente. Com o array de dependências vazio, a chamada inicial acontece apenas uma vez quando o componente é montado.

### 2. Como o try/catch e o response.ok nos ajudam a lidar com erros de rede e erros HTTP?

O try/catch permite identificar e tratar erros que acontecem durante a comunicação com a API, como problemas de conexão. Já o response.ok verifica se a resposta HTTP foi bem-sucedida. Como o fetch não considera respostas como 404 ou 500 erros de rede automaticamente, precisamos verificar response.ok para identificar essas situações e apresentar mensagens adequadas ao usuário.

---

Desenvolvido como atividade prática de React e consumo de API pública.