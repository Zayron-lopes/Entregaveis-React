# Gerenciador de Tarefas: lifting state up e useEffect

App em React, Vite e Tailwind CSS com componentes que compartilham estado pelo pai
(*lifting state up*) e efeitos colaterais com `useEffect`.

## Como rodar

```bash
npm create vite@latest gerenciador-tarefas -- --template react
cd gerenciador-tarefas
npm install
npm install -D tailwindcss@3 postcss autoprefixer
npx tailwindcss init -p
```

Depois copie os arquivos deste projeto para dentro dele:

1. Substitua `tailwind.config.js`, `src/index.css`, `src/main.jsx` e `src/App.jsx`.
2. Crie a pasta `src/components` com os arquivos correspondentes.
3. Apague `src/App.css` e a pasta `src/assets`.
4. Rode `npm run dev` e abra `http://localhost:5173`.

> O `App.jsx` precisa ficar em `src/App.jsx`, fora da pasta `components`.
> Se mudar o `tailwind.config.js` com o servidor ligado, reinicie o `npm run dev`.

## Estrutura

```
src/
├── components/
│   ├── Cronometro.jsx
│   ├── Formulario.jsx
│   ├── Lista.jsx
│   └── Parte1Demo.jsx
├── App.jsx
├── index.css
└── main.jsx
```

## Parte 1: Lifting state up (`Parte1Demo.jsx`)

Antes, o estado `curtidas` ficava dentro do botão, e o componente irmão `PlacarCurtidas` não
conseguia lê-lo, porque props só descem do pai para o filho. A solução foi subir o estado
para o pai comum, que passa o valor para um irmão e uma função para o outro.

```jsx
// Antes: estado preso no filho
function BotaoCurtir() {
  const [curtidas, setCurtidas] = useState(0)
  ...
}

// Depois: estado no pai
function Parte1Demo() {
  const [curtidas, setCurtidas] = useState(0)
  return (
    <>
      <BotaoCurtir onCurtir={() => setCurtidas((c) => c + 1)} />
      <PlacarCurtidas curtidas={curtidas} />
    </>
  )
}
```

## Parte 2: Gerenciador de tarefas

| Componente | Papel | Recebe por props |
|---|---|---|
| `App` (pai) | Guarda o estado `tarefas` e as funções que o alteram | |
| `Formulario` (filho 1) | Escreve: coleta o texto e chama a função do pai | `onAdicionar` |
| `Lista` (filho 2) | Lê: exibe as tarefas e avisa o pai das ações | `tarefas`, `onAlternar`, `onRemover` |

- O texto digitado no formulário é estado **local** do `Formulario`, porque mais ninguém
  precisa dele. Só o que é compartilhado sobe para o `App`.
- As tarefas pendentes são um valor **derivado**: `tarefas.filter(t => !t.concluida).length`.
- O `useEffect` do `App` atualiza o título da aba (ex.: "3 tarefas pendentes") quando
  `pendentes` muda.
- Se o nome da tarefa estiver vazio, o campo fica com borda vermelha e uma mensagem de erro.

## Parte 3: Cronômetro com cleanup (`Cronometro.jsx`)

```jsx
useEffect(() => {
  const intervalo = setInterval(() => setSegundos((s) => s + 1), 1000)
  return () => clearInterval(intervalo) // cleanup
}, [])
```

- O `[]` faz o efeito rodar só uma vez, quando o componente aparece.
- O `return` é o **cleanup**: o React o executa antes de remover o componente. Sem ele, o timer
  continuaria rodando em segundo plano.
- Em desenvolvimento, o `StrictMode` monta, desmonta e monta o componente de novo de
  propósito. É isso que mostra se o cleanup está certo. Com ele, só existe um timer ativo.

## Reflexão

### O que acontece se omitirmos o array de dependências do `useEffect`?

O array de dependências diz ao React **quando** o efeito deve rodar de novo:

| Forma | Quando o efeito roda |
|---|---|
| `useEffect(() => {...})` (sem array) | Depois de **todo** render |
| `useEffect(() => {...}, [])` | Só depois do primeiro render |
| `useEffect(() => {...}, [pendentes])` | No primeiro render e quando `pendentes` muda |

Sem o array, o efeito roda a cada render, e isso causa problemas:

- **Loop infinito:** se o efeito chama um `setState`, ele provoca um novo render, que roda o
  efeito de novo, que chama o `setState` outra vez, e assim por diante.
- **Trabalho desperdiçado:** o efeito refaz uma tarefa (como atualizar o título) mesmo
  quando nada mudou.
- **Timers e listeners acumulados:** no cronômetro, cada tick altera o estado e gera um
  render. Sem o array, o efeito recriaria o `setInterval` a cada segundo. Com o cleanup isso
  funciona, mas é desperdício e perde precisão. Sem o cleanup, os timers se acumulam e a
  contagem passa a andar cada vez mais rápido.

### Como funciona o fluxo de dados no lifting state up?

O React tem fluxo de dados **unidirecional**: os dados descem do pai para os filhos por props, e
os filhos só se comunicam com o pai chamando funções recebidas por props. Irmãos não conversam
entre si, e por isso o estado que dois irmãos compartilham sobe para o pai comum mais próximo,
que passa a ser a **única fonte da verdade**.

```mermaid
flowchart TD
    App["App (pai)<br/>estado: tarefas"]
    Form["Formulario"]
    Lista["Lista"]

    App -- "props: onAdicionar (função)" --> Form
    App -- "props: tarefas, onAlternar, onRemover" --> Lista
    Form -- "chama onAdicionar(texto)" --> App
    Lista -- "chama onAlternar(id) / onRemover(id)" --> App
```

Passo a passo ao adicionar uma tarefa:

1. O usuário envia o `Formulario`, que chama `onAdicionar(texto)`.
2. O `App` executa `setTarefas` com um array novo (`[...atual, novaTarefa]`).
3. O `App` renderiza de novo e envia o array atualizado à `Lista` por props.
4. O `pendentes` muda e o `useEffect` atualiza o título da aba.

**Custo:** em árvores muito profundas, repassar props por vários níveis ("prop drilling") fica
trabalhoso. Nesses casos, usa-se Context API ou outra biblioteca de estado.
