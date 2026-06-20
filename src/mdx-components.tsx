import type { ComponentPropsWithoutRef } from 'react'
import { Link } from 'react-router-dom'
import Callout from './components/Callout'
import { Card, Cards } from './components/Card'
import CodeBlock from './components/CodeBlock'
import Kbd from './components/Kbd'

/** Smart anchor: internal slugs route via react-router; hashes + URLs stay native. */
function Anchor({ href = '', ...props }: ComponentPropsWithoutRef<'a'>) {
  const external = /^(https?:|mailto:)/.test(href)
  const hash = href.startsWith('#')
  if (external) {
    return <a href={href} target="_blank" rel="noreferrer" {...props} />
  }
  if (hash || href === '') {
    return <a href={href} {...props} />
  }
  const to = href.startsWith('/') ? href : `/${href}`
  return <Link to={to} {...props} />
}

/**
 * Components made available to every MDX page via <MDXProvider>. Custom
 * components (Callout, Card, Cards, Kbd) can be used in any .mdx file without
 * an explicit import.
 */
export const mdxComponents = {
  a: Anchor,
  pre: CodeBlock,
  Callout,
  Card,
  Cards,
  Kbd,
}
