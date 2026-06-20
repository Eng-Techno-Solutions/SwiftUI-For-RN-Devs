import type { ComponentType } from 'react'

export interface PageFrontmatter {
  title: string
  description?: string
  eyebrow?: string
}

export interface PageModule {
  default: ComponentType<Record<string, unknown>>
  frontmatter: PageFrontmatter
}

const slugOf = (path: string) => path.replace('./content/', '').replace('.mdx', '')

// Lazy only — each page's MDX (with its build-time-highlighted code) becomes its
// own chunk, fetched when the route is visited. Page metadata lives in each file's
// frontmatter (single source of truth) and is read once the chunk loads.
const loaderModules = import.meta.glob<PageModule>('./content/*.mdx')

export const pageLoaders: Record<string, () => Promise<PageModule>> = {}
for (const path in loaderModules) {
  pageLoaders[slugOf(path)] = loaderModules[path]
}

export const hasPage = (slug: string) => slug in pageLoaders
