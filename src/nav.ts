export interface NavItem {
  slug: string
  /** Short label shown in the sidebar. */
  label: string
}

export interface NavGroup {
  heading: string
  items: NavItem[]
}

/**
 * Single source of truth for sidebar order, grouping, and prev/next paging.
 * Page titles/descriptions live in each MDX file's frontmatter — only the
 * short sidebar label lives here.
 */
export const nav: NavGroup[] = [
  {
    heading: 'Getting Started',
    items: [{ slug: 'index', label: 'Overview' }],
  },
  {
    heading: 'Swift Language',
    items: [
      { slug: 'swift-basics', label: 'Swift Basics' },
      { slug: 'optionals', label: 'Optionals' },
      { slug: 'functions-closures', label: 'Functions & Closures' },
      { slug: 'collections', label: 'Collections' },
      { slug: 'structs-classes-enums', label: 'Structs, Classes & Enums' },
      { slug: 'protocols-extensions', label: 'Protocols & Extensions' },
      { slug: 'error-handling', label: 'Error Handling' },
      { slug: 'generics', label: 'Generics' },
      { slug: 'concurrency', label: 'Concurrency' },
    ],
  },
  {
    heading: 'SwiftUI',
    items: [
      { slug: 'views', label: 'Views & Modifiers' },
      { slug: 'state', label: 'State Management' },
      { slug: 'layout', label: 'Layout' },
      { slug: 'lists', label: 'Lists & ScrollViews' },
      { slug: 'navigation', label: 'Navigation' },
      { slug: 'tabs', label: 'Tabs' },
      { slug: 'controls', label: 'Controls & Input' },
      { slug: 'images', label: 'Images & Media' },
      { slug: 'animations', label: 'Animations' },
    ],
  },
  {
    heading: 'Data & Networking',
    items: [
      { slug: 'networking', label: 'Networking' },
      { slug: 'persistence', label: 'Persistence' },
    ],
  },
  {
    heading: 'Build It',
    items: [{ slug: 'building-an-app', label: 'To-Do App' }],
  },
]

/** Flattened, ordered list — drives prev/next paging. */
export const flatNav: NavItem[] = nav.flatMap((group) => group.items)

/** Route path for a slug ('index' is the site root). */
export function pathFor(slug: string): string {
  return slug === 'index' ? '/' : `/${slug}`
}
