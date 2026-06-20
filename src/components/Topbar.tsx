import { Link } from 'react-router-dom'

interface TopbarProps {
  onMenuToggle: () => void
}

export default function Topbar({ onMenuToggle }: TopbarProps) {
  return (
    <header className="topbar">
      <button className="menu-btn" aria-label="Toggle menu" onClick={onMenuToggle}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 6h18M3 12h18M3 18h18" />
        </svg>
      </button>
      <Link className="brand" to="/">
        <span className="bird">S</span> SwiftUI Docs
        <span className="tag">for React Native developers</span>
      </Link>
      <span className="spacer" />
      <span className="ghlink">Swift &amp; SwiftUI reference</span>
      <a
        className="powered-by"
        href="https://engtechnos.com"
        target="_blank"
        rel="noopener noreferrer"
      >
        Powered by <strong>Eng Techno</strong>
      </a>
    </header>
  )
}
