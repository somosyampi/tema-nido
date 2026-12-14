# Nido

Tema de casa e decoração da vitrine nova da Yampi, para lojas de móveis, objetos e utilidades: compra por
ambiente, fotos de ambiente com pontos que levam aos produtos e a ficha de materiais e medidas na página de
produto.

## Usar numa loja

Instale o Nido pela página Temas do painel da Yampi. O código do tema instalado se edita no editor de código do
painel ou pela [Yampi CLI](https://github.com/somosyampi/yampi-cli):

```console
$ yampi theme pull --store minhaloja --installation <id>
$ yampi theme push -m "Troca o título do banner"
```

## O que vem no tema

- Três estilos prontos, Bétula, Oliva e Argila, e as configurações de cores, fontes, cantos, espaçamento,
  botões, formato das fotos e cards de produto.
- Variantes que os estilos combinam: cabeçalho com o logo à esquerda, no centro ou mínimo, fixo e
  transparente sobre o banner; menu do celular em gaveta ou em tela cheia; carrinho em gaveta, janela ou
  flutuante; rodapé com a marca grande, em colunas ou mínimo; três cards de produto; fotos do produto com
  miniaturas ao lado, embaixo ou em grade; descrição em acordeão ou em abas; filtros na lateral, numa barra
  no topo ou num painel.
- Seções que valem em qualquer página: banner principal, compre por ambiente, compre o ambiente, coleções por
  estilo, vitrine de produtos, produtos em destaque, categorias, imagem com texto, texto, banners
  promocionais, carrossel de imagens, benefícios, depoimentos, perguntas frequentes e vídeo.
- Página de produto com vantagens da compra, entrega e montagem, materiais e medidas, compre junto,
  avaliações e produtos relacionados.

## Estrutura

- `theme.json`: nome, versão, os hosts externos que as seções usam e o que o catálogo de temas mostra.
- `config/`: as configurações globais e os presets.
- `sections/<nome>/`: o `schema.json`, que o editor mostra, e o `index.tsx`, com o HTML da seção.
  As do kit da landing page (`kit-*`) levam só o `index.tsx`, porque o schema delas vem do núcleo.
- `templates/` e `groups/`: as seções iniciais de cada página, o cabeçalho e o rodapé.
- `src/`, `styles/` e `public/`: o código que as seções dividem, o CSS, as fontes e os ícones.

O build é o do núcleo, [`@useyampi/storefront-core`](https://github.com/somosyampi/storefront-core):
`npm install` e `npm run build`. Os componentes de compra vêm do
[store-components](https://github.com/somosyampi/store-components). O [AGENTS.md](AGENTS.md) diz como
trabalhar no tema.

## Fontes

As fontes moram no tema, em `public/fonts/`, nos subconjuntos latino e latino estendido, e a loja não pede
nada ao Google Fonts. As três têm a licença [SIL Open Font License 1.1](https://openfontlicense.org):

- Gloock, a dos títulos;
- Outfit, a do texto;
- Libre Caslon Text, a alternativa com serifa para títulos e texto.

## Versões e licença

Cada versão do catálogo tem uma tag `vX.Y.Z` e uma release neste repositório. A licença do código é a MIT
([`LICENSE`](LICENSE)).
