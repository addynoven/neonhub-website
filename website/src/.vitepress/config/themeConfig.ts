import type { DefaultTheme } from 'vitepress'

import { base } from './base'
import nav from './navigation/navbar'
import sidebar from './navigation/sidebar'

const themeConfig: DefaultTheme.Config = {
  logo: {
    src: '/img/logo-128px.png',
    width: 24,
    height: 24,
  },

  nav,
  sidebar,

  outline: [2, 3],

  socialLinks: [
    {
      icon: 'github',
      link: 'https://github.com/addynoven/NeonHub',
      ariaLabel: 'Project GitHub',
    },
  ],

  footer: {
    message: `<a href="https://github.com/addynoven/neonhub-website/blob/main/LICENSE" target="_blank">Website under MPL-2.0</a> <span class="divider">|</span> <a href="${base}privacy/">Privacy policy</a>`,
    copyright: 'Website template by <a href="https://github.com/mihonapp/website" target="_blank">Mihon</a>',
  },

  editLink: {
    pattern: 'https://github.com/addynoven/neonhub-website/edit/main/website/src/:path',
    text: 'Help us improve this page',
  },

  lastUpdated: {
    text: 'Last updated',
    formatOptions: {
      forceLocale: true,
      dateStyle: 'long',
      timeStyle: 'short',
    },
  },

  search: {
    provider: 'local',
  },
}

export default themeConfig
