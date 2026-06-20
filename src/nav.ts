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
      { slug: 'properties', label: 'Properties & Key Paths' },
      { slug: 'protocols-extensions', label: 'Protocols & Extensions' },
      { slug: 'generics', label: 'Generics' },
      { slug: 'error-handling', label: 'Error Handling' },
      { slug: 'access-control', label: 'Access Control' },
      { slug: 'memory-management', label: 'Memory Management' },
      { slug: 'concurrency', label: 'Concurrency' },
    ],
  },
  {
    heading: 'SwiftUI Fundamentals',
    items: [
      { slug: 'views', label: 'Views & Modifiers' },
      { slug: 'state', label: 'State Management' },
      { slug: 'environment', label: 'Environment & DI' },
      { slug: 'layout', label: 'Layout' },
      { slug: 'lists', label: 'Lists & ScrollViews' },
      { slug: 'grids', label: 'Grids & Scroll Views' },
      { slug: 'theming', label: 'Theming & Design Tokens' },
    ],
  },
  {
    heading: 'SwiftUI Components',
    items: [
      { slug: 'controls', label: 'Controls & Input' },
      { slug: 'components', label: 'Component Catalog' },
      { slug: 'reusable-views', label: 'Reusable Views' },
      { slug: 'gestures', label: 'Gestures' },
      { slug: 'modals', label: 'Sheets & Modals' },
      { slug: 'navigation', label: 'Navigation' },
      { slug: 'tabs', label: 'Tabs' },
      { slug: 'images', label: 'Images & Media' },
      { slug: 'assets', label: 'Assets & Resources' },
      { slug: 'drawing', label: 'Drawing & Shapes' },
      { slug: 'charts', label: 'Charts' },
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
    heading: 'Production',
    items: [
      { slug: 'app-structure', label: 'App Structure' },
      { slug: 'architecture', label: 'Architecture' },
      { slug: 'accessibility', label: 'Accessibility' },
      { slug: 'localization', label: 'Localization' },
      { slug: 'testing', label: 'Testing' },
      { slug: 'performance', label: 'Performance' },
    ],
  },
  {
    heading: 'Build It',
    items: [
      { slug: 'building-an-app', label: 'To-Do App' },
      { slug: 'building-movioo', label: 'Movies App' },
    ],
  },
]

/** Flattened, ordered list — drives prev/next paging. */
export const flatNav: NavItem[] = nav.flatMap((group) => group.items)

/** Route path for a slug ('index' is the site root). */
export function pathFor(slug: string): string {
  return slug === 'index' ? '/' : `/${slug}`
}
