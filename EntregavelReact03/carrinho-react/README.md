# Loja React: carrinho de compras com estado

App interativa feita com React, Vite e Tailwind CSS: contador com `useState`, carrinho de
compras com estado imutável e checkout com validação.

## Como rodar

```bash
npm create vite@latest carrinho-react -- --template react
cd carrinho-react
npm install
npm install -D tailwindcss@3 postcss autoprefixer
npx tailwindcss init -p
```

Depois copie os arquivos deste projeto para dentro dele:

1. Substitua `tailwind.config.js`, `src/index.css`, `src/main.jsx` e `src/App.jsx`.
2. Crie as pastas `src/components`, `src/data` e `src/utils` com os arquivos correspondentes.
3. Apague `src/App.css`.
4. Rode `npm run dev` e abra `http://localhost:5173`.

> Use `tailwindcss@3`. O `content` do `tailwind.config.js` precisa apontar para `./src/**/*.{js,jsx,ts,tsx}`.
> Se mudar esse arquivo com o servidor ligado, reinicie o `npm run dev`.

## Estrutura

```
src/
├── components/
│   ├── Alert.jsx
│   ├── Button.jsx
│   ├── Carrinho.jsx
│   ├── Checkout.jsx
│   ├── Contador.jsx
│   ├── Footer.jsx
│   ├── Header.jsx
│   ├── Input.jsx
│   └── ProdutoCard.jsx
├── data/produtos.js
├── utils/formatar.js
├── App.jsx
├── index.css
└── main.jsx
```

## Parte 1: Contador (`Contador.jsx`)

`useState(0)` devolve o valor atual e a função que o atualiza. Quando essa função é chamada,
o React guarda o novo valor e executa o componente de novo (**re-renderização**), e a tela
passa a mostrar o valor novo. Abra o console (F12) para ver uma mensagem a cada render.

Em desenvolvimento, o `StrictMode` executa cada render duas vezes de propósito, para ajudar
a achar erros. Por isso a mensagem pode aparecer repetida.

## Parte 2: Carrinho (`App.jsx`, `Carrinho.jsx`, `ProdutoCard.jsx`)

O estado do carrinho fica no `App`, e os componentes filhos recebem dados e funções por props.

| Ação | Como é feita (sem alterar o array original) |
|---|---|
| Adicionar produto novo | `[...atual, { ...produto, quantidade: 1 }]` |
| Aumentar quantidade | `atual.map(item => item.id === id ? { ...item, quantidade: item.quantidade + 1 } : item)` |
| Diminuir quantidade | `map` com `{ ...item, quantidade: item.quantidade - 1 }` e depois `filter(item => item.quantidade > 0)` |
| Remover item | `atual.filter(item => item.id !== id)` |

- **Total:** `carrinho.reduce((soma, item) => soma + item.preco * item.quantidade, 0)`. É um
  valor *derivado* do estado, calculado a cada render, então não precisa de um `useState` próprio.
- **Feedback no botão:** o `ProdutoCard` tem um estado `adicionado`. Ao clicar, o botão fica
  verde com "✓ Adicionado!" por 1,2 segundo (via `useEffect` com `setTimeout`).

## Parte 3: Checkout (`Checkout.jsx`)

- Se o nome estiver vazio, o campo recebe a prop `erro`, e o `Input` mostra a **borda vermelha**
  (`border-red-500`) e a mensagem "O nome é obrigatório." (`text-red-600`).
- O e-mail também é validado com uma expressão regular simples.
- Com o formulário válido, a compra é finalizada, o carrinho é esvaziado e um `Alert` de
  sucesso aparece.
- O botão fica desabilitado enquanto o carrinho estiver vazio.

## Reflexão

**Por que não devemos mutar o estado diretamente (ex.: `carrinho.push(item)`) e qual a
importância do spread operator (`[...carrinho, item]`) no React?**

### O problema de mutar o estado

O React decide se precisa re-renderizar comparando o valor novo do estado com o antigo **pela
referência** (se é o mesmo objeto na memória). O `push` altera o array **no mesmo lugar**, então
a referência continua igual:

```jsx
// ERRADO
carrinho.push(item)
setCarrinho(carrinho) // mesma referência: o React acha que nada mudou e a tela não atualiza
```

Os problemas de mutar o estado:

- **A tela não atualiza:** como a referência não mudou, o React ignora o `setCarrinho`. O
  array fica diferente do que está na tela.
- **Bugs difíceis de achar:** cada render deve ser uma "foto" do estado naquele momento. Se
  alguém altera essa foto por fora, partes do código passam a ver dados diferentes.
- **Quebra otimizações e dependências:** `React.memo` e as dependências do `useEffect`
  também comparam por referência, então deixam de reagir à mudança.
- **Dificulta depurar:** sem o valor antigo preservado, não dá para comparar o antes e o
  depois nem desfazer uma ação.

### O que o spread operator resolve

O spread cria uma **cópia nova** com os mesmos elementos mais o novo:

```jsx
// CERTO
setCarrinho([...carrinho, item]) // novo array = nova referência = o React re-renderiza
```

O array antigo continua intacto, e o React percebe que a referência mudou. Para objetos,
vale o mesmo: `{ ...item, quantidade: item.quantidade + 1 }` cria um objeto novo em vez de
alterar o original.

### Pontos de atenção

- O spread faz uma **cópia rasa**: para mudar algo dentro de um objeto dentro do array, é preciso
  copiar cada nível (`map` + `{ ...item }`), como no carrinho deste projeto.
- Métodos que **mudam** o array (`push`, `pop`, `splice`, `sort`, `reverse`) devem ser evitados
  no estado. Os que **devolvem um array novo** (`map`, `filter`, `concat`, `slice`) são seguros.
- Quando o novo valor depende do anterior, use a forma funcional: `setCarrinho(atual => [...atual, item])`.
  Assim o cálculo parte sempre do estado mais recente.
