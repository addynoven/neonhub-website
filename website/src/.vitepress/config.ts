import process from 'node:process'
import { fileURLToPath, URL } from 'node:url'
import ElementPlus from 'unplugin-element-plus/vite'
import { defineConfig, loadEnv } from 'vitepress'

// Theme related config
import { base } from './config/base'
import headConfig from './config/headConfig'

// Enhanced meta generation
import generateMeta from './config/hooks/generateMeta'

// Allows generation of social preview images
import generateOgImages from './config/hooks/generateOgImages'

import markdownConfig from './config/markdownConfig'

import { getStableRelease } from './config/releaseData'

// For use with loading Markdown plugins
import themeConfig from './config/themeConfig'

const title = 'Neon Hub'
const description = 'Manga, novels and anime in one Android app.'

const env = loadEnv('', process.cwd())
const hostname: string = env.VITE_HOSTNAME || 'https://addynoven.github.io/NeonHub'

export default defineConfig({
  base,
  outDir: '../dist',
  lastUpdated: true,
  cleanUrls: true,
  title,
  description,
  sitemap: {
    hostname: `${hostname}/`,
  },
  head: headConfig,
  markdown: markdownConfig,
  themeConfig,
  transformPageData: async (pageData) => {
    if (pageData.filePath === 'changelogs/[tag].md') {
      const tag = (pageData as any).params?.tag as string | undefined
      if (tag) {
        const version = tag.startsWith('v') ? tag.slice(1) : tag
        pageData.frontmatter ||= {}
        pageData.frontmatter.title = `v${version}`

        const release = await getStableRelease(tag)
        const publishedAt = release?.published_at || release?.created_at || ''

        const prettyDate = publishedAt
          ? new Date(publishedAt).toLocaleDateString('en', { month: 'short', day: 'numeric', year: 'numeric' })
          : undefined

        const versionLabel = tag
        const desc = prettyDate
          ? `Changelog for Neon Hub ${versionLabel}, released on ${prettyDate}`
          : `Changelog for Neon Hub ${versionLabel}`

        pageData.frontmatter.description = pageData.frontmatter.description || desc
        pageData.title = pageData.frontmatter.title
        pageData.description = pageData.frontmatter.description
      }
    }
    return pageData
  },
  transformHead: async context => generateMeta(context, hostname),
  buildEnd: async (context) => {
    await generateOgImages(context)
  },
  vite: {
    resolve: {
      alias: [
        {
          // Used to show the release version on navbar.
          find: /^.*\/VPNavBarMenu\.vue$/,
          replacement: fileURLToPath(
            new URL('./theme/components/CustomNavBarMenu.vue', import.meta.url),
          ),
        },
        {
          find: /^.*VPNavScreenMenu\.vue$/,
          replacement: fileURLToPath(
            new URL('./theme/components/CustomNavScreenMenu.vue', import.meta.url),
          ),
        },
        {
          find: /^.*VPSwitchAppearance\.vue$/,
          replacement: fileURLToPath(
            new URL('./theme/components/CustomSwitchAppearance.vue', import.meta.url),
          ),
        },
      ],
    },
    plugins: [ElementPlus({})],
    ssr: {
      noExternal: ['element-plus'],
    },
  },
})
