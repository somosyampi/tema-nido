# Banners de demonstração

Banners prontos para a loja de demonstração do Nido e para divulgar o tema. O texto já está na imagem, com as
fontes e as cores do tema, e é de demonstração: sem marca real, com preços ilustrativos. Esta pasta fica fora de
`public/` e não entra no pacote do tema.

## Principais

Para o **Banner principal** com o layout **Só a imagem**: suba a versão de computador como a imagem do banner e a
de celular como a imagem para celular.

| Banner | Campanha | Computador (2400 × 1000) | Celular (1080 × 1440) |
| --- | --- | --- | --- |
| 1 | Lançamento: nova coleção "Casa leve, dias tranquilos" | `principal-1-computador.webp` | `principal-1-celular.webp` |
| 2 | Coleção: quarto sereno, jogos de cama em linho | `principal-2-computador.webp` | `principal-2-celular.webp` |
| 3 | Promoção: semana da mesa posta, até 30% off | `principal-3-computador.webp` | `principal-3-celular.webp` |
| 4 | Presente: kits a partir de R$ 149, embalagem grátis | `principal-4-computador.webp` | `principal-4-celular.webp` |
| 5 | Institucional: marcenaria, montagem e entrega agendada | `principal-5-computador.webp` | `principal-5-celular.webp` |

## Secundários

Para a seção **Banners promocionais**, dois lado a lado ou três em mosaico, no meio da página inicial. Todos têm
1200 × 900.

| Banner | Campanha | Arquivo |
| --- | --- | --- |
| 1 | Banho: toalhas a partir de R$ 79 | `secundario-1.webp` |
| 2 | Iluminação: até 20% off | `secundario-2.webp` |
| 3 | Cozinha: novidades em utensílios | `secundario-3.webp` |
| 4 | Sala de jantar: montagem inclusa | `secundario-4.webp` |

## Como refazer

Cada banner tem o HTML de origem ao lado, que usa o `banners.css` e as fontes de `public/fonts/`. Baixe as fotos
listadas no [CREDITS.md](CREDITS.md) para `fotos/`, abra o HTML no Chrome no tamanho do banner (o mesmo arquivo
desenha a versão de computador e, numa tela mais alta que larga, a de celular), capture a tela e converta para
webp com qualidade 82.
