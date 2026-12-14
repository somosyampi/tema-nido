# tema-nido

O Nido é um tema de casa e decoração da vitrine nova da Yampi. A plataforma da Yampi monta o modelo de cada
página com o núcleo (`@useyampi/storefront-core`), e o tema só devolve o HTML. O [README](README.md) explica o
uso; este arquivo, como trabalhar no tema.

## Onde fica cada coisa

- `theme.json`: nome, versão (semver), os hosts externos que as seções usam e o `catalog`, com o que o catálogo de
  temas mostra: descrição, destaques, novidades da versão, imagens de `public/catalogo/` e a loja de demonstração.
- `config/`: as configurações globais (`settings_schema.json`) e os presets Bétula, Oliva e Argila. As variantes
  que valem na loja toda (cabeçalho, menu do celular, carrinho, rodapé, card de produto, fotos e informações do
  produto, filtros) moram nas configurações globais, e cada preset combina as suas. O Bétula traz os valores
  padrão de tudo o que os outros dois mudam, para o lojista voltar ao começo.
- `sections/<nome>/`: o `schema.json`, que é o que o editor mostra, e o `index.tsx`, com o HTML da seção, que
  recebe as `SectionProps` do núcleo.
  As do kit de conversão da landing page (`kit-*`) levam só o `index.tsx`: o schema delas vem do núcleo.
- `templates/` e `groups/`: as seções iniciais de cada página, o cabeçalho e o rodapé.
- `src/`: o Worker (`index.tsx`), a montagem da página (`page.tsx`), o código do navegador e as ilhas
  (`client.tsx`, `rail.tsx`), o card, a grade e os cabeçalhos de seção (`shared.tsx`), a vitrine das
  categorias e da busca (`listing.tsx`), os ícones (`icons.tsx`), a ficha de materiais e medidas (`specs.ts`,
  com o teste ao lado) e os substitutos de `next/*` (`shims/`).
- `styles/`: um CSS só, com os tokens em `:root`, e o `fonts.css`.
- `public/`: fontes, ícones e imagens, servidos em `/_yampi/tema/`. Os SVGs de `public/icons/` são as
  miniaturas que o editor mostra nas opções de ícone: têm os mesmos traços de `src/icons.tsx`.

## Regras

1. **O tema só desenha.** Recebe o modelo pronto e devolve HTML; não busca dados nem chama API. Os valores
   de cada loja vêm do editor, pela API, e nunca moram no tema.
2. **O HTML de cada seção mora na pasta dela.** Do `@useyampi/store-components`, use só as peças de comportamento
   (preço, carrinho, variação, filtros, `https`), não seções inteiras.
3. **Só quatro pacotes:** `react`, `react-dom`, `@useyampi/store-components` e `@useyampi/storefront-core`, além dos
   arquivos do tema. O build roda sem rede, com as versões que a plataforma escolhe, e recusa qualquer outro
   import.
4. **JavaScript no navegador só onde HTML e CSS não chegam.** Menu, filtros e ordenação são popover, abas são
   rádios, perguntas são `<details>` e os carrosséis rolam com scroll-snap. Uma ilha é um componente
   `'use client'`, exportado pelo nome, com duas pontas que usam o mesmo nome:
   - no servidor, ele é desenhado dentro do `island()` do `src/island.tsx`, que põe o marcador `yampi-island`
     com o nome e as props;
   - no navegador, o `src/client.tsx` o registra no `ISLANDS`.

   Sem uma das pontas, o componente fica sem comportamento.
5. **O `schema.json` é o contrato com o editor e com a API.** Patch e minor só acrescentam campos, com valor
   padrão. Renomear, trocar o tipo ou tirar um campo ou uma seção é versão major e pede migração da configuração
   das lojas.
6. **Host externo** (imagem, iframe) que uma seção usa é declarado em `hosts`, no `theme.json`, e o build
   confere o formato.
7. **Um CSS só,** sem framework: cada regra pesa em todas as páginas. Cores, fontes e medidas vêm dos tokens,
   que as configurações globais trocam.
8. **Fontes do próprio tema.** Só `woff2`, dos subconjuntos latino e latino estendido, com licença aberta; nada
   carregado do Google em tempo de execução. Fonte nova entra no `fonts.css`, nas opções do
   `settings_schema.json` e no pré-carregamento do `src/index.tsx`.

## Landing pages

A landing page é a página de venda de um produto, em `/pages/{slug}`. O documento dela é da loja, e o tema só a
desenha.

- `templates/landing.json`: a composição com que uma landing page nova começa (contagem regressiva, compra,
  garantias, imagem e texto, avaliações e perguntas frequentes), sem seção fixa.
- `sections/kit-*/`: as 8 seções do kit de conversão (`kit-offer`, `kit-countdown`, `kit-visitors`,
  `kit-combos`, `kit-reviews`, `kit-guarantees`, `kit-faq` e `kit-story`). Cada uma desenha só com
  `model.page === 'landing'` e leva só o `index.tsx`: o schema vem do núcleo, e o build recusa o tema se faltar
  alguma.
- A compra (`LandingOffer`), a contagem regressiva (`LandingCountdown`) e as pessoas na loja (`LandingVisitors`)
  são ilhas registradas no `src/client.tsx`. A compra recebe só os campos do produto que usa e aproveita o
  invólucro e o tamanho das fotos da página de produto (`sections/product-main/`). O botão do kit diz "Adicionar
  kit ao carrinho" (`addKit`, o padrão do componente), com a palavra "carrinho" do tema.
- O CSS das classes `landing-*` fica no fim do `styles/theme.css`, com os tokens do tema. Os ícones `lock` e
  `check` das garantias estão no `src/icons.tsx`.
- Têm `landing` em `pages` as seções de conteúdo que só leem os próprios campos: `banners`, `carousel`, `faq`,
  `image-text`, `perks`, `testimonials`, `text` e `video`. As outras (`categories`, `featured`, `hero`, `look`,
  `rooms`, `shelf` e `styles`) ficaram de fora: listam outros produtos, levam para outras páginas da loja ou
  servem só à página inicial.

## Busca e filtros

- A categoria, a coleção, a promoção e a busca dividem a vitrine de `src/listing.tsx`. Filtros, ordenação e
  paginação são links e funcionam sem JavaScript.
- A raiz da vitrine leva `data-yampi-listing`, e tudo o que muda fica dentro dela: grade, filtros, contagem,
  ordenação e paginação. Quando um link ou um formulário `GET` de dentro dela aponta para o mesmo caminho com
  outra busca, o script da plataforma troca só essa área, sem recarregar a página.
- O painel de filtros é o `aside#filtros` do store-components; pelo `id`, ele volta aberto depois da troca.
  Painel novo precisa de `id` fixo.
- Enquanto a página nova não chega, a área ganha `data-yampi-loading` e `aria-busy`: os cards viram o esqueleto,
  só em CSS, com a animação sob `prefers-reduced-motion: no-preference`.
- Depois da troca, o `src/client.tsx` monta as ilhas da área nova (evento `yampi:listing`) e solta as que saíram
  da página.

## Largura e página de produto

- A configuração global "Largura da página" (`page_layout`) escolhe entre a página contida e a tela cheia. Na
  tela cheia, o `<main>` leva `data-width="full"`, a `--max` vira `100vw` e o bloco do fim do `styles/theme.css`
  leva o destaque e os banners até a borda, sem cantos arredondados, dá à vitrine de 4 a 6 colunas e aumenta a
  galeria do produto; o texto longo (`.prose`) fica em 72ch.
- A descrição e os detalhes do produto têm dois layouts, no campo "Descrição e detalhes" (`info_layout`) da
  seção do produto: cartões, o padrão, com um cartão arredondado por assunto (`.info-card`), e abas ou sanfonas,
  que segue "Informações do produto" (`product_info`) nas configurações. A ficha técnica fica na seção
  `product-specs`, que lê os pares com o `specs` de `@useyampi/store-components/lib/specs`.
- Os detalhes passam pelo `Specs` do store-components: as linhas "nome: valor" e as tabelas de duas colunas
  viram uma lista de pares (`dl.specs`), e o resto fica como texto. O tema não inventa campos de produto:
  medidas e cuidados só aparecem quando o lojista os escreve nas especificações.

## Estilo do tema

- **Segmento:** casa, móveis e decoração, de quem monta a casa aos poucos e compra pensando no ambiente.
- **Tom:** acolhedor e caseiro, em madeira clara, linho, oliva e argila. Os textos falam como quem cuida da
  própria casa ("Peças que a gente usaria na própria sala, escolhidas a dedo", "Uma casa se faz aos poucos") e
  são práticos quando é preciso ("Meça o espaço e a passagem por portas e corredores"). Dizem ambiente, cômodo,
  cantinho, peça.
- **Tipografia:** Gloock nos títulos, serifa de alto contraste e curvas cheias, no peso 400; Outfit no texto,
  geométrica e limpa. A Libre Caslon Text, de livro, é a dos títulos do Argila. Rótulos em maiúsculas espaçadas.
- **Cores:** `--color-background` linho, `--color-surface` areia, `--color-text` marrom escuro, `--color-accent`
  oliva (aviso e destaques) e `--color-sale` argila. O botão principal é marrom; o rodapé, verde-musgo escuro.
- **Formas e ritmo:** cantos suaves de 16px (`--r`), que valem também para as fotos (`media_shape`, com arco e
  reto como opções), botão em pílula e sombra macia (`--shadow`). O card põe a foto quadrada, inteira, sobre a
  superfície; seções de 56 a 112px vezes `density`, página de até 1320px.
- **Variações:** cabeçalho em linha, centralizado ou mínimo; carrinho em gaveta, janela ou flutuante; rodapé com
  a marca grande, em colunas ou mínimo; card sobre a superfície, com contorno ou sem moldura; galeria ao lado,
  embaixo ou em grade; filtros na lateral, no topo ou num painel; banner principal dividido, com o texto sobre a
  foto ou só a imagem; categorias em círculos, cartões ou etiquetas; ambientes em fotos ou ícones.
- **Presets:** Bétula (o padrão), Argila (terracota e bege quente, Libre Caslon, botão terracota em maiúsculas,
  fotos em arco, card sem moldura e centrado, mais espaço, cabeçalho mínimo e transparente) e Oliva (verde-oliva,
  Outfit nos títulos, botão e cantos menores, card com contorno, cabeçalho centralizado).
- **Fotos:** ambientes arrumados e vividos, em luz natural de janela: madeira, linho, cerâmica, palha e plantas;
  no "Compre o ambiente", espaço livre em volta das peças para os pontos. Sem rosto identificável nem logo.
- **Evite:** cor fria ou saturada, preto puro, canto reto, o branco frio de showroom e produto recortado em fundo
  branco nos banners, que pedem ambiente.

## Antes de dar por pronto

- `npm run build`: valida o contrato e compila. `npm test`: a ficha de materiais e medidas.
- Confira no navegador as páginas que a mudança toca, pelo conteúdo, no computador e no celular, na prévia de
  uma loja de teste: o `yampi theme push` devolve o link.
- Mudou uma configuração global? Confira os três presets.

## Publicação

- A versão é a do `theme.json`, a mesma do catálogo, e cada uma tem a tag `vX.Y.Z` neste repositório: o
  `yampi theme init` começa um tema novo a partir dela.
- Versão publicada não muda: uma correção é uma versão nova. O que pede migração é major; seção ou campo novo,
  minor; o resto, patch. Mudança só no README, no AGENTS.md ou na licença não leva versão.
- Toda mudança que chega às lojas sobe a versão do `theme.json` no mesmo pull request e troca o
  `catalog.changes` pelo que mudou nela, em frases para o lojista.
- Depois do merge, a Yampi marca o commit da `main` com a tag `vX.Y.Z`, cria a release
  (`gh release create vX.Y.Z`) com as notas do `catalog.changes`, em **Mudanças incompatíveis** (com a
  migração), **Novidades** e **Correções**, e publica essa versão no catálogo a partir da tag.

## Código, comentários e commits

- Identificadores e commits em inglês; textos e comentários em português.
- O padrão é não comentar. Ficam só o `ponytail:` (atalho deliberado, com o limite e o caminho para ampliar) e,
  em uma linha, o comportamento do navegador que faria alguém "consertar" o código e quebrá-lo. Nada de
  docblock, cabeçalho, divisória ou legenda.
- Um assunto por commit. A primeira linha é curta e no imperativo; o corpo diz o que mudou e por quê.

## Pull requests

- Toda mudança entra por branch e pull request. O merge fica com quem revisa.
- A descrição é curta, em português: o que muda, por quê, o que quem usa precisa trocar e como foi conferido.
