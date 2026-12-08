# Mini Projeto React

Projeto criado com Vite (template React), com os componentes `Header`, `Footer`,
`Card` e `Lista`.

## Como criar o projeto

```bash
npm create vite@latest mini-projeto-react -- --template react
cd mini-projeto-react
npm install
npm run dev
```

### Limpeza do boilerplate

1. Apague `src/App.css`, `src/assets/react.svg` e `public/vite.svg`.
2. Substitua o conteúdo de `src/index.css`, `src/App.jsx` e `src/main.jsx` pelos arquivos deste projeto.
3. Crie a pasta `src/components` e adicione `Header.jsx`, `Footer.jsx`, `Card.jsx` e `Lista.jsx`.

## Estrutura

```
src/
├── components/
│   ├── Card.jsx
│   ├── Footer.jsx
│   ├── Header.jsx
│   └── Lista.jsx
├── App.jsx
├── index.css
└── main.jsx
```

## Reflexão

**Explique a diferença entre a abordagem imperativa (JavaScript puro/manipulação do DOM)
e a declarativa (React). Por que o Virtual DOM otimiza a performance?**

### Imperativa x declarativa

Na abordagem **imperativa**, o programador descreve *passo a passo como* a tela deve ser
alterada: buscar o elemento, criar um novo nó, definir o texto, inserir no lugar certo,
remover o antigo.

```js
const li = document.createElement('li')
li.textContent = 'Novo item'
document.querySelector('ul').appendChild(li)
```

Conforme a aplicação cresce, é preciso lembrar de atualizar manualmente cada parte da
tela afetada, e o código fica difícil de manter.

Na abordagem **declarativa**, o programador descreve *como a tela deve ser* para um
determinado estado, e a biblioteca descobre como chegar lá.

```jsx
<ul>
  {itens.map((item) => <li key={item}>{item}</li>)}
</ul>
```

Quando `itens` muda, o React atualiza a tela sozinho. O código é mais previsível e fácil
de ler, porque a interface é uma função do estado.

### Virtual DOM

O Virtual DOM é uma representação leve da interface, feita de objetos JavaScript em
memória. Quando o estado muda, o React:

1. gera uma nova árvore virtual;
2. compara com a anterior (processo chamado de *reconciliação* ou *diffing*);
3. aplica no DOM real **apenas as diferenças encontradas**.

Mexer no DOM real é relativamente caro, porque pode forçar o navegador a recalcular
layout e redesenhar a página. Ao agrupar as mudanças e atualizar só o necessário, o
React evita trabalho desnecessário. É por isso que a `key` nas listas é importante: ela
ajuda o React a identificar qual item mudou, entrou ou saiu.

**Observação:** o Virtual DOM não é mais rápido do que uma manipulação manual do DOM
perfeitamente otimizada. A vantagem é permitir um código declarativo, simples de manter,
com desempenho bom o bastante na maioria dos casos.
