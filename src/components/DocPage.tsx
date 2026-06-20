import { Suspense, lazy, useEffect, useMemo } from 'react'
import { useParams, useLocation } from 'react-router-dom'
import { pageLoaders } from '../pages'
import { flatNav } from '../nav'
import Pager from './Pager'

export default function DocPage() {
  const { slug } = useParams()
  const key = slug ?? 'index'
  const location = useLocation()
  const loader = pageLoaders[key]
  const navItem = flatNav.find((i) => i.slug === key)

  useEffect(() => {
    document.title = navItem ? `${navItem.label} · SwiftUI Docs` : 'SwiftUI Docs'
  }, [navItem])

  // Scroll to top on page change; honor in-page hash anchors.
  useEffect(() => {
    if (location.hash) {
      const el = document.getElementById(location.hash.slice(1))
      if (el) {
        el.scrollIntoView()
        return
      }
    }
    window.scrollTo(0, 0)
  }, [key, location.hash])

  // Wrap the lazy page so its frontmatter (eyebrow/title/lead) renders from the
  // same chunk as the body — keeps code-splitting intact, no eager metadata.
  const Page = useMemo(() => {
    if (!loader) return null
    return lazy(async () => {
      const mod = await loader()
      const { eyebrow, title, description } = mod.frontmatter
      const Body = mod.default
      const Wrapped = () => (
        <>
          {eyebrow && <div className="eyebrow">{eyebrow}</div>}
          <h1>{title}</h1>
          {description && <p className="lead">{description}</p>}
          <Body />
        </>
      )
      return { default: Wrapped }
    })
  }, [loader])

  if (!Page) {
    return (
      <div className="content-inner">
        <div className="eyebrow">404</div>
        <h1>Page not found</h1>
        <p className="lead">
          No doc lives at <code>/{key}</code>. Use the sidebar to find your way back.
        </p>
      </div>
    )
  }

  const idx = flatNav.findIndex((i) => i.slug === key)
  const prev = idx > 0 ? flatNav[idx - 1] : null
  const next = idx >= 0 && idx < flatNav.length - 1 ? flatNav[idx + 1] : null

  return (
    <article className="content-inner">
      <Suspense fallback={<div style={{ minHeight: '60vh' }} />}>
        <Page />
      </Suspense>
      <Pager prev={prev} next={next} />
    </article>
  )
}
