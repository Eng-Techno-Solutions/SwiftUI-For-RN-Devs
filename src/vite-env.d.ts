/// <reference types="vite/client" />

declare module '*.mdx' {
  import type { ComponentType } from 'react'
  export const frontmatter: {
    title: string
    description?: string
    eyebrow?: string
  }
  const MDXComponent: ComponentType<Record<string, unknown>>
  export default MDXComponent
}
