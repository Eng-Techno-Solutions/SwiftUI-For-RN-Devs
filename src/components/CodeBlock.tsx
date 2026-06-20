import { useRef, useState, type ComponentPropsWithoutRef } from 'react'

/**
 * Wraps Shiki-highlighted <pre> blocks (emitted by rehype-pretty-code) with a
 * hover copy button. The language badge is rendered purely in CSS from the
 * `data-language` attribute, so it never ends up in the copied text.
 */
export default function CodeBlock(props: ComponentPropsWithoutRef<'pre'>) {
  const preRef = useRef<HTMLPreElement>(null)
  const [copied, setCopied] = useState(false)

  const copy = () => {
    const text = preRef.current?.innerText ?? ''
    void navigator.clipboard.writeText(text).then(() => {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1500)
    })
  }

  return (
    <div className="code-wrap">
      <button
        type="button"
        className={`copy-btn${copied ? ' copied' : ''}`}
        onClick={copy}
        aria-label="Copy code to clipboard"
      >
        {copied ? 'Copied' : 'Copy'}
      </button>
      <pre {...props} ref={preRef} />
    </div>
  )
}
