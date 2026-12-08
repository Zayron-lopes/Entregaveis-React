# Biblioteca UI com React + Tailwind CSS

Biblioteca de componentes reutilizáveis (`Card`, `Button`, `Badge`, `Input` e `Alert`),
estilizados com Tailwind CSS e com variações controladas por props.

## Parte 1: Instalação e configuração do Tailwind (Vite)

```bash
npm create vite@latest ui-tailwind -- --template react
cd ui-tailwind
npm install
npm install -D tailwindcss@3 postcss autoprefixer
npx tailwindcss init -p
```

> **Importante:** use `tailwindcss@3`. O Tailwind v4 não tem mais o comando `init` e não usa
> `tailwind.config.js` por padrão (a configuração passou a ser feita no CSS). Este projeto
> segue o v3 porque o enunciado pede a diretiva `content` no `tailwind.config.js`.

**1. `tailwind.config.js`:** a diretiva `content` aponta para a pasta `src`:

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: { extend: {} },
  plugins: [],
}
```

**2. `src/index.css`:** substitua todo o conteúdo por:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

**3.** Apague `src/App.css` e rode `npm run dev`.

## Estrutura

```
src/
├── components/
│   ├── Alert.jsx
│   ├── Badge.jsx
│   ├── Button.jsx
│   ├── Card.jsx
│   ├── Footer.jsx
│   ├── Header.jsx
│   ├── Input.jsx
│   └── Lista.jsx
├── App.jsx
├── index.css
└── main.jsx
```

## Componentes e props

| Componente | Props | Valores |
|---|---|---|
| `Button` | `variant` | `primary` (padrão), `secondary`, `danger` |
| | `size` | `sm`, `md` (padrão), `lg` |
| | `disabled`, `type`, `onClick` | |
| `Badge` | `variant` | `default` (padrão), `info`, `success`, `warning`, `danger` |
| `Input` | `label`, `type`, `value`, `onChange`, `placeholder` | |
| | `erro` | texto do erro; deixa a borda vermelha e mostra a mensagem |
| `Card` | `titulo`, `descricao`, `children` | `children` aceita Badge, Button etc. |
| `Alert` | `variant` | `success` (padrão), `error`, `warning` |
| | `titulo`, `children` | título e mensagem |

Exemplos:

```jsx
<Button variant="danger" size="lg">Excluir</Button>
<Badge variant="success">Ativo</Badge>
<Input label="E-mail" value={email} onChange={...} erro="E-mail inválido" />
<Alert variant="warning" titulo="Atenção!">Revise os dados.</Alert>
```

### Como as variações funcionam

Cada componente guarda as classes de cada variante em um objeto e escolhe uma pela prop:

```jsx
const variants = {
  primary: 'bg-blue-600 text-white hover:bg-blue-700',
  danger: 'bg-red-600 text-white hover:bg-red-700',
}

<button className={variants[variant]} />
```

As classes são escritas **por inteiro**. Montar o nome por concatenação (`` `bg-${cor}-600` ``)
não funciona, porque o Tailwind lê o código como texto e só gera o CSS das classes que
aparecem completas nele.

## Reflexão

**Quais as vantagens e desvantagens de usar Tailwind CSS em vez de arquivos CSS
tradicionais na componentização do React?**

### Vantagens

- **Estilo junto do componente:** a aparência fica no mesmo arquivo da estrutura. Para
  entender ou mudar um componente, não é preciso abrir um `.css` separado.
- **Sem conflito de nomes:** no CSS tradicional as classes são globais, e um `.card` em um
  lugar pode afetar outro. Com utilitários, não há nomes para inventar nem colidir.
- **Variações simples com props:** trocar cor ou tamanho vira escolher uma entrada de um
  objeto, como no `Button` e no `Alert`.
- **Consistência visual:** cores, espaçamentos e tamanhos vêm de uma escala padronizada.
- **CSS final pequeno:** o Tailwind gera só as classes que aparecem no código.
- **Estados e responsividade no próprio JSX:** `hover:`, `focus:` e `md:` dispensam
  `:hover` e `@media` em outro arquivo.
- **Rapidez no desenvolvimento:** dá para estilizar sem sair do JSX.

### Desvantagens

- **JSX mais poluído:** elementos com muitas classes ficam longos e difíceis de ler.
- **Curva de aprendizado:** é preciso aprender os nomes das utilitárias, o que atrapalha no começo.
- **Repetição sem componentização:** os mesmos conjuntos de classes se espalham pelo código se
  não forem encapsulados em componentes. Em React isso se resolve com componentes como `Button`.
- **Classes dinâmicas exigem cuidado:** montar nomes por concatenação quebra a geração do CSS.
- **Mistura de estrutura e aparência:** quem defende a separação de responsabilidades do
  CSS tradicional vê isso como um retrocesso.
- **Dependência de ferramenta e configuração:** há instalação, versões diferentes (v3 e v4
  configuram de formas distintas) e um passo de build.
- **Casos muito customizados:** animações complexas e estilos fora da escala podem pedir
  valores arbitrários ou CSS próprio.

### Conclusão

No React, o componente já é a unidade de reuso. Por isso o Tailwind combina bem: o estilo
é encapsulado junto do componente, e a repetição de classes deixa de ser problema. O custo
é um JSX mais carregado e a necessidade de aprender o vocabulário da ferramenta.
