import { Link } from 'react-router-dom'
import { pathFor, type NavItem } from '../nav'

interface PagerProps {
  prev: NavItem | null
  next: NavItem | null
}

export default function Pager({ prev, next }: PagerProps) {
  return (
    <nav className="pager">
      {prev ? (
        <Link className="prev" to={pathFor(prev.slug)}>
          <div className="dir">&larr; Previous</div>
          <div className="ttl">{prev.label}</div>
        </Link>
      ) : (
        <span style={{ flex: 1 }} />
      )}
      {next ? (
        <Link className="next" to={pathFor(next.slug)}>
          <div className="dir">Next &rarr;</div>
          <div className="ttl">{next.label}</div>
        </Link>
      ) : (
        <span style={{ flex: 1 }} />
      )}
    </nav>
  )
}
