# Catálogo de Cursos: app multi-página com React Router

App em React, Vite e Tailwind CSS com navegação entre páginas sem recarregar o navegador:
Home, Listagem e Detalhes (rota dinâmica), com NavBar fixa e responsiva.

## Como rodar

```bash
npm create vite@latest app-rotas -- --template react
cd app-rotas
npm install
npm install react-router-dom@7
npm install -D tailwindcss@3 postcss autoprefixer
npx tailwindcss init -p
```

Depois copie os arquivos deste projeto para dentro dele:

1. Substitua `tailwind.config.js`, `src/index.css`, `src/main.jsx` e `src/App.jsx`.
2. Crie as pastas `src/components`, `src/pages` e `src/data` com os arquivos correspondentes.
3. Apague `src/App.css` e a pasta `src/assets`.
4. Rode `npm run dev` e abra `http://localhost:5173`.

> **Sobre a versão do React Router:** o projeto usa `react-router-dom@7`, como pede o enunciado.
> Nas versões mais novas (v8 em diante), o pacote `react-router-dom` foi removido: instala-se
> `react-router` e os imports passam a vir de `'react-router'`. Fora isso, a API usada aqui
> (`BrowserRouter`, `Routes`, `Route`, `NavLink`, `Outlet`, `useParams`) é a mesma.
> O `App.jsx` precisa ficar em `src/App.jsx`. Se mudar o `tailwind.config.js`, reinicie o servidor.

## Estrutura

```
src/
├── components/
│   ├── Layout.jsx
│   ├── NavBar.jsx
│   └── NivelBadge.jsx
├── data/cursos.js
├── pages/
│   ├── Detalhes.jsx
│   ├── Home.jsx
│   ├── Listagem.jsx
│   └── NaoEncontrada.jsx
├── App.jsx
├── index.css
└── main.jsx
```

## Rotas

| URL | Página | Observação |
|---|---|---|
| `/` | `Home` | Rota índice do Layout |
| `/itens` | `Listagem` | Cards em grade responsiva |
| `/item/:id` | `Detalhes` | Rota dinâmica: `useParams` captura o `id` |
| qualquer outra | `NaoEncontrada` | Rota `*` (404) |

## Parte 1: Instalação e configuração

- `npm install react-router-dom@7`
- `main.jsx`: o `<BrowserRouter>` envolve o `<App />`.
- `App.jsx`: `<Routes>` contém as `<Route path=... element=... />`, e o React Router renderiza
  só a que casa com a URL atual.

## Parte 2: Páginas, NavBar e Layout

- **Layout com `Outlet`:** a rota pai (sem `path`) usa o `Layout`, que tem a NavBar, o `<main>` e o
  rodapé. O `<Outlet />` marca onde entra a página da rota atual.
- **NavBar fixa:** `fixed inset-x-0 top-0 z-50`. O `<main>` tem `pt-24` para o conteúdo não ficar
  escondido atrás dela.
- **NavBar responsiva:** em telas pequenas aparece o botão ☰ que abre um menu empilhado; a partir
  de `md` os links ficam em linha (`hidden md:flex`).
- **`NavLink` com classe de ativo:** o `className` recebe `{ isActive }` e troca as classes do link
  da rota atual (`bg-indigo-900 text-white`). O `end` no link da Home evita que ele fique ativo
  em todas as páginas. O link "Listagem" também fica ativo na página de detalhes.

## Parte 3: Rota dinâmica com `useParams`

```jsx
// App.jsx
<Route path="item/:id" element={<Detalhes />} />

// Detalhes.jsx
const { id } = useParams()          // em /item/3 -> id === '3'
const curso = cursos.find((c) => String(c.id) === id)
```

O valor de `useParams` chega **sempre como texto**, mesmo sendo um número, por isso a
comparação usa `String(c.id)`. Se não existir curso com aquele ID, a página mostra "Curso não
encontrado" e um link para voltar.

## Reflexão

**Qual a diferença entre o roteamento tradicional do HTML (vários arquivos .html) e o roteamento
de uma SPA (Single Page Application) com React Router?**

### Roteamento tradicional (vários arquivos `.html`)

Cada página é um arquivo diferente (`index.html`, `sobre.html`, `contato.html`). Ao clicar em
um link `<a href="sobre.html">`:

1. o navegador faz uma **nova requisição** ao servidor;
2. o servidor devolve **outro arquivo HTML completo**;
3. o navegador descarta a página atual e **recarrega tudo**: HTML, CSS e JavaScript.

Todo o estado da página anterior se perde, e há uma piscada de tela em branco a cada troca.

### Roteamento de uma SPA com React Router

O servidor entrega **um único `index.html`** e o JavaScript da aplicação, **uma só vez**. Depois
disso, a navegação acontece no navegador:

1. o `Link`/`NavLink` intercepta o clique e **impede o recarregamento**;
2. o React Router muda a URL com a **History API** (`pushState`), sem requisição de página;
3. o `<Routes>` compara a URL com as rotas e **renderiza o componente correspondente**.

Só as partes que mudam são atualizadas. O estado de componentes que continuam na tela (como
a NavBar) é preservado, a troca é quase instantânea, e o botão voltar funciona porque o
histórico é mantido.

| | HTML tradicional | SPA com React Router |
|---|---|---|
| Arquivos HTML | Um por página | Apenas um (`index.html`) |
| Clique em um link | Nova requisição e recarga total | Troca de componente, sem recarregar |
| Estado da página | Perdido a cada navegação | Preservado enquanto o componente existir |
| Quem decide a página | O servidor | O JavaScript no navegador |
| Carregamento inicial | Leve (só a página pedida) | Maior (baixa o JavaScript do app todo) |

### Pontos de atenção da SPA

- **Servidor com fallback:** ao abrir `/item/3` direto (ou dar F5), o servidor precisa devolver o
  `index.html`. Sem isso, a URL dá erro 404 mesmo funcionando dentro do app.
- **SEO:** buscadores têm mais dificuldade com conteúdo que só aparece após o JavaScript rodar.
  Para sites que dependem disso, usa-se renderização no servidor (SSR) ou pré-renderização.
- **Primeiro carregamento mais pesado:** o JavaScript inicial é maior, e é comum dividir o
  código em partes carregadas sob demanda.
