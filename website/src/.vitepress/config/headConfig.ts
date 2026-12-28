import type { HeadConfig } from 'vitepress'
import { base } from './base'

const headConfig: HeadConfig[] = [
  ['meta', { name: 'darkreader-lock' }],
  ['meta', { name: 'theme-color', content: '#101014' }],
  ['meta', { name: 'msapplication-TileColor', content: '#101014' }],
  ['meta', { name: 'viewport', content: 'width=device-width, initial-scale=1.0' }],
  ['meta', { name: 'referrer', content: 'no-referrer-when-downgrade' }],
  ['link', { rel: 'icon', type: 'image/x-icon', href: `${base}favicon.ico` }],
  ['link', { rel: 'icon', type: 'image/png', sizes: '32x32', href: `${base}favicon-32x32.png` }],
  ['link', { rel: 'icon', type: 'image/png', sizes: '16x16', href: `${base}favicon-16x16.png` }],
  ['link', { rel: 'manifest', href: `${base}site.webmanifest` }],
  ['link', { rel: 'mask-icon', href: `${base}safari-pinned-tab.svg`, color: '#101014' }],
  ['link', { rel: 'apple-touch-icon', sizes: '180x180', href: `${base}apple-touch-icon.png` }],
  ['meta', { name: 'twitter:card', content: 'summary' }],
  ['meta', { property: 'og:site_name', content: 'Neon Hub' }],
  ['meta', { property: 'og:description', content: 'Manga, novels and anime in one Android app.' }],
  ['meta', { property: 'og:locale', content: 'en_US' }],
  ['meta', { property: 'og:type', content: 'website' }],
]

export default headConfig
