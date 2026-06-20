import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import mdx from '@mdx-js/rollup'
import remarkGfm from 'remark-gfm'
import remarkFrontmatter from 'remark-frontmatter'
import remarkMdxFrontmatter from 'remark-mdx-frontmatter'
import rehypeSlug from 'rehype-slug'
import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import rehypePrettyCode, { type Options as PrettyCodeOptions } from 'rehype-pretty-code'

// Syntax highlighting runs at BUILD time (Shiki) — zero runtime cost / no client bundle.
// github-dark-default gives vivid, high-contrast token colors; keepBackground:false drops
// the theme's near-black canvas so we can set a softer charcoal background in CSS.
const prettyCodeOptions: PrettyCodeOptions = {
  theme: 'github-dark-default',
  keepBackground: false,
  defaultLang: 'plaintext',
}

export default defineConfig({
  plugins: [
    {
      enforce: 'pre',
      ...mdx({
        providerImportSource: '@mdx-js/react',
        remarkPlugins: [
          remarkGfm,
          remarkFrontmatter,
          [remarkMdxFrontmatter, { name: 'frontmatter' }],
        ],
        rehypePlugins: [
          rehypeSlug,
          [rehypePrettyCode, prettyCodeOptions],
          [rehypeAutolinkHeadings, { behavior: 'wrap' }],
        ],
      }),
    },
    react(),
    tailwindcss(),
  ],
})
