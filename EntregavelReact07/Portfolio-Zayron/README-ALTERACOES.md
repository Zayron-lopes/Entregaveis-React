# Atualização visual do portfólio

O projeto foi reorganizado para seguir a referência visual enviada: fundo branco e azul claro, navegação superior, apresentação com foto, indicadores, sobre mim, tecnologias, projetos, formação, certificados e contato.

## Como adicionar sua foto
1. Escolha uma foto de rosto com boa iluminação.
2. Copie a imagem para a pasta `public`.
3. Renomeie o arquivo para `foto-perfil.jpg`.
4. O componente inicial já procura esse caminho: `/foto-perfil.jpg`.

## Como executar
No terminal, dentro da pasta do projeto:

```bash
npm install
npm run dev
```

Para gerar a versão de produção:

```bash
npm run build
```

## Ajustes pessoais para revisar
- Confira se os níveis exibidos nos cards de tecnologias representam sua experiência real.
- Atualize os textos da formação conforme nome da instituição, curso e período corretos.
- Adicione o arquivo `public/curriculo.pdf` para ativar o botão de currículo.
- Substitua links `#` dos projetos pelos endereços reais quando estiverem publicados.
- Confirme o endereço de LinkedIn em `src/data.js` caso queira exibi-lo.
