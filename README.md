# Site — Escola de Dança Márcia Dy

Site institucional em **HTML, CSS e JavaScript puro** (sem frameworks e sem etapa de build).
Para visualizar, basta abrir o `index.html` no navegador.

## Páginas

| Arquivo            | Conteúdo                                                                 |
|--------------------|--------------------------------------------------------------------------|
| `index.html`       | Início: hero, essência, números, modalidades, espetáculo, agenda com contagem regressiva, diferenciais, Instagram e chamada para matrícula |
| `sobre.html`       | História, missão/visão/valores, direção, metodologia, linha do tempo e espaço |
| `modalidades.html` | Ballet, Jazz, Ginástica Rítmica e Contemporâneo, turmas e dicas para a primeira aula |
| `eventos.html`     | Próximo evento (com contagem), lista filtrável, detalhes em janela, destaque "Era Uma Vez", manual do espectador e festivais |
| `galeria.html`     | Galeria com filtros por categoria e visualizador (setas do teclado e gesto de deslizar no celular) |
| `contato.html`     | Canais de contato, formulário que abre o WhatsApp com a mensagem pronta, mapa e perguntas frequentes |
| `404.html`         | Página de "não encontrado" |

## Estrutura

```
escola-marcia-dy/
├── index.html, sobre.html, modalidades.html, eventos.html, galeria.html, contato.html, 404.html
├── css/style.css        ← todo o visual (cores e fontes no topo, em :root)
├── js/data.js           ← DADOS: eventos, galeria e contatos da escola
├── js/main.js           ← comportamento (menu, animações, eventos, galeria, formulário)
└── assets/img/          ← logo, favicons e fotos (thumbs/ = versões leves)
```

## Como editar o conteúdo

- **Eventos**: edite o array `eventos` em `js/data.js`. O site separa sozinho "Próximos" e "Realizados" pela data,
  calcula a contagem regressiva e monta os cards e a janela de detalhes. Há instruções no topo do arquivo.
- **Galeria**: edite o array `galeria` em `js/data.js` (foto grande em `src`, versão leve em `thumb`).
- **Telefone, Instagram e endereço**: em `js/data.js` (objeto `escola`) e também no cabeçalho e rodapé de cada página.
  O cabeçalho e o rodapé se repetem em todos os HTMLs; ao alterar, replique nas 7 páginas.
- **Cores e fontes**: variáveis no início de `css/style.css` (`--rose`, `--gold`, `--midnight`…).
- **Links de WhatsApp**: qualquer elemento com `data-wa="mensagem"` vira um link para o WhatsApp da escola com essa mensagem.
- **Formulário**: `contato.html?modalidade=Ballet` já abre o formulário com a modalidade escolhida.

## Antes de publicar (importante)

1. **Fotos**: as fotos atuais são **ilustrativas** (banco gratuito Unsplash). Troque pelas fotos reais da escola,
   mantendo os mesmos nomes de arquivo em `assets/img/` (ou atualize os caminhos). Recomendado: JPG de até ~1600 px
   de largura, e uma cópia de ~760 px em `assets/img/thumbs/`.
2. **Logo**: `assets/img/logo-marcia-dy.png` foi recortado de uma captura de tela. Se a escola tiver o arquivo
   original (PNG/SVG em alta), substitua-o, junto com os favicons.
3. **Textos**: revise com a escola os textos de história, direção, missão/visão/valores, as perguntas frequentes
   e a menção à aula experimental. Foram escritos a partir do Instagram da escola e precisam de confirmação.
4. **Redes sociais (Open Graph)**: após definir o domínio, adicione no `<head>` de cada página
   `<meta property="og:image" content="https://SEU-DOMINIO/assets/img/...">` com uma imagem 1200×630.

## Próximo passo: banco de dados

Todo o acesso a dados passa pelo objeto `API` no início de `js/main.js`:

```js
const API = {
  eventos: () => Promise.resolve(DATA.eventos),   // hoje: dados locais
  galeria: () => Promise.resolve(DATA.galeria)
};
```

Quando houver back-end, basta trocar por chamadas à API, mantendo o mesmo formato JSON de `js/data.js`:

```js
const API = {
  eventos: () => fetch('/api/eventos').then(r => r.json()),
  galeria: () => fetch('/api/galeria').then(r => r.json())
};
```

Sugestões para essa fase: um painel administrativo para cadastrar eventos e fotos, gravar os contatos do formulário
(`POST /api/contatos`, além de abrir o WhatsApp) e, se fizer sentido, matrículas online.

## Créditos das fotos ilustrativas

Fotos do [Unsplash](https://unsplash.com) (licença Unsplash: uso gratuito). Servem apenas como espaço reservado até a
chegada das fotos oficiais da escola.
