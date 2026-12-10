# 💻 Meu Portfólio — React

Portfólio pessoal desenvolvido com React e Vite para apresentar minha trajetória na área de tecnologia, meus conhecimentos, projetos e formação acadêmica.

O projeto foi desenvolvido com foco em organização de componentes, reutilização de código, responsividade e boas práticas de desenvolvimento front-end.

## 🚀 Tecnologias utilizadas

- **React** — construção da interface.
- **JavaScript** — lógica e manipulação de dados.
- **Vite** — ambiente de desenvolvimento e build.
- **Tailwind CSS** — estilização e responsividade.
- **React Router** — navegação entre páginas.
- **Context API** — gerenciamento do tema da aplicação.
- **GitHub API** — integração para exibição de repositórios.

## ✨ Funcionalidades

- Apresentação pessoal.
- Seção Sobre Mim.
- Exibição de tecnologias e níveis de conhecimento.
- Galeria de projetos desenvolvidos.
- Integração com a API do GitHub.
- Página de formação acadêmica e cursos.
- Exibição de certificados.
- Links para GitHub, LinkedIn e e-mail.
- Alternância entre tema claro e escuro.
- Layout responsivo para computadores, tablets e celulares.
- Componentes reutilizáveis.

## 📂 Estrutura do projeto

```text
Portfolio-Zayron/
│
├── public/
│   ├── foto-perfil.JPG
│   └── curriculo.pdf
│
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── Sobre.jsx
│   │   ├── Tecnologias.jsx
│   │   ├── Formacao.jsx
│   │   ├── Contato.jsx
│   │   ├── Certificados.jsx
│   │   ├── Card.jsx
│   │   └── Button.jsx
│   │
│   ├── contexts/
│   │   └── ThemeContext.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Projetos.jsx
│   │   └── FormacaoContato.jsx
│   │
│   ├── services/
│   │   └── api.js
│   │
│   ├── data.js
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
│
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## ⚙️ Como executar o projeto

### 1. Clone o repositório

```bash
git clone URL_DO_SEU_REPOSITORIO
```

### 2. Entre na pasta do projeto

```bash
cd Portfolio-Zayron
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Execute o servidor de desenvolvimento

```bash
npm run dev
```

O Vite disponibilizará o endereço local, normalmente:

```text
http://localhost:5173
```

## 🏗️ Gerar versão de produção

Para gerar a versão otimizada do projeto:

```bash
npm run build
```

Os arquivos finais serão gerados na pasta `dist/`.

Para visualizar a versão de produção localmente:

```bash
npm run preview
```

## 🎨 Personalização

As principais informações do portfólio estão organizadas em:

- `src/data.js` — nome, apresentação, projetos, tecnologias, certificados e contatos.
- `src/styles.css` — estilos, cores, responsividade e modo escuro.
- `src/contexts/ThemeContext.jsx` — gerenciamento da alternância de temas.

## 🌐 Publicação

O projeto pode ser publicado em plataformas como:

- Vercel
- Netlify

Após a publicação, adicione o endereço do portfólio nesta seção.

**Link do portfólio:** A adicionar.

## 👨‍💻 Autor

Desenvolvido por **Zayron Lopes**.

- GitHub: [Zayron-lopes](https://github.com/Zayron-lopes)

---

Projeto desenvolvido como parte da minha evolução nos estudos de programação e desenvolvimento web.