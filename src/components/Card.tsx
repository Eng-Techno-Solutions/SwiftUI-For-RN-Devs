import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

export function Cards({ children }: { children: ReactNode }) {
  return <div className="cards">{children}</div>
}

interface CardProps {
  /** Internal slug path (e.g. "/optionals") or an absolute URL. */
  href: string
  title: string
  children: ReactNode
}

export function Card({ href, title, children }: CardProps) {
  const external = /^https?:\/\//.test(href)
  const inner = (
    <>
      <h3>{title}</h3>
      <p>{children}</p>
    </>
  )
  if (external) {
    return (
      <a className="card" href={href} target="_blank" rel="noreferrer">
        {inner}
      </a>
    )
  }
  return (
    <Link className="card" to={href}>
      {inner}
    </Link>
  )
}
