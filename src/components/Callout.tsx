import type { ReactNode } from 'react'

export type CalloutType = 'rn' | 'note' | 'warn' | 'tip'

interface CalloutProps {
  type?: CalloutType
  /** Override the default label text. */
  title?: ReactNode
  children: ReactNode
}

const DEFAULTS: Record<CalloutType, { label: string; icon: string }> = {
  rn: { label: 'Coming from React Native', icon: '⚛' },
  note: { label: 'Note', icon: '' },
  warn: { label: 'Heads up', icon: '' },
  tip: { label: 'Tip', icon: '' },
}

export default function Callout({ type = 'note', title, children }: CalloutProps) {
  const { label, icon } = DEFAULTS[type]
  return (
    <div className={`callout ${type}`}>
      <span className="clabel">
        {icon && <span aria-hidden="true">{icon}</span>}
        {title ?? label}
      </span>
      {children}
    </div>
  )
}
