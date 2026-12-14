import type { AnchorHTMLAttributes } from 'react'

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string | URL; prefetch?: boolean | null; replace?: boolean; scroll?: boolean }

// ponytail: o pacote ainda escreve as rotas antigas (/produto/x, /categoria/x); aqui viram as da loja, até ele usar as rotas do núcleo.
const ROUTES: [RegExp, string][] = [
  [/^\/produto\/([^/?#]+)/, '/$1/p'],
  [/^\/colecao\/([^/?#]+)/, '/$1/l'],
  [/^\/promocao\//, '/promocoes/'],
  [/^\/categoria\//, '/'],
]

// Só a primeira regra que casa: em sequência, um produto chamado "categoria" viraria /categoria/p e depois /p.
const route = (href: string) => {
  const rule = ROUTES.find(([from]) => from.test(href))
  return rule ? href.replace(...rule) : href
}

export default function Link({ href, prefetch, replace, scroll, ...rest }: Props) {
  return <a href={route(String(href))} {...rest} />
}
