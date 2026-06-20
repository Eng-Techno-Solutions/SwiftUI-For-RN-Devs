import { useEffect, useMemo, useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { nav, pathFor } from '../nav'

export default function Sidebar() {
  const [query, setQuery] = useState('')
  const searchRef = useRef<HTMLInputElement>(null)

  // "/" focuses the filter, matching the original docs shortcut.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === '/' && document.activeElement !== searchRef.current) {
        e.preventDefault()
        searchRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  const q = query.trim().toLowerCase()
  const groups = useMemo(
    () =>
      nav
        .map((group) => ({
          ...group,
          items: q
            ? group.items.filter((item) => item.label.toLowerCase().includes(q))
            : group.items,
        }))
        .filter((group) => group.items.length > 0),
    [q],
  )

  return (
    <aside className="sidebar">
      <input
        ref={searchRef}
        className="search"
        type="text"
        placeholder="Filter topics  /"
        aria-label="Filter topics"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      {groups.map((group) => (
        <div className="nav-group" key={group.heading}>
          <h4>{group.heading}</h4>
          {group.items.map((item) => (
            <NavLink
              key={item.slug}
              to={pathFor(item.slug)}
              end={item.slug === 'index'}
              className={({ isActive }) => (isActive ? 'active' : '')}
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      ))}
    </aside>
  )
}
