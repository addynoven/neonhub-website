<script setup lang="ts">
import MarkdownIt from 'markdown-it'
import { withBase } from 'vitepress'
import { computed } from 'vue'
import { useLatestRelease } from '../composables/useLatestRelease'
import { data as built } from '../data/release.data'
import { formatChangelog } from '../utils/formatChangelog'
import Contributors from './Contributors.vue'

const props = withDefaults(defineProps<{
  hideAssetSelectionTip?: boolean
}>(), {
  hideAssetSelectionTip: false,
})
const release = useLatestRelease()

// A release newer than this build has no page here yet, so link to GitHub.
const releasePage = computed(() => release.value.tag_name === built.stable.tag_name
  ? withBase(`/changelogs/${release.value.tag_name}`)
  : release.value.html_url)

const md = new MarkdownIt({ html: true })

const changelog = computed(() => formatChangelog(md, release.value.body, {
  hideAssetSelectionTip: props.hideAssetSelectionTip,
}))
</script>

<template>
  <div class="changelog">
    <header>
      <IconNewspaperVariant />
      <h2>Changelog <span className="version-name">{{ release.tag_name }}</span></h2>
    </header>
    <div v-html="changelog" />
    <Contributors
      :body="release.body!"
      :author="release.author.login"
      :tag="release.tag_name"
    />
  </div>
  <div class="fullChangelog">
    <p>
      View the release page
      <a :href="releasePage">
        here
      </a>
    </p>
  </div>
</template>

<style lang="stylus">
.changelog {
  display: block
  border: 1px solid var(--vp-c-bg-soft)
  border-radius: 12px
  background-color: var(--vp-c-bg-soft)
  transition: border-color 0.25s, background-color 0.25s
  padding: 24px
  height: 100%
  margin: 1.5em auto 0.5em

  header {
    display: flex
    align-items: baseline
    margin: 0 0 1rem
  }

  svg {
    font-size: 1.2em
    margin-right: 0.5rem
    vertical-align: middle
  }

  h2 {
    font-size: 1.5rem
    margin: 0
    padding: 0
    color: var(--vp-c-text-1)
    border: none

    .version-name {
      font-size: 1rem
      color: var(--vp-c-text-2)
      margin-left: 0.5rem
    }
  }

  div > p {
    margin: 0 0 1rem
    color: var(--vp-c-text-2)
    font-size: 0.9rem
  }

  table {
    border-radius: 8px
    border-collapse: collapse
    border: 1px solid var(--vp-c-divider)

    tr,
    th,
    td {
      border: none
      width: 100%
    }

    tbody tr {
      border-top: 1px solid var(--vp-c-divider)
    }

    tr > td {
      &:first-child {
        color: var(--vp-c-text-2)
      }

      &:last-child {
        font-family: var(--vp-font-family-mono)
        font-size: var(--vp-code-font-size)
      }
    }
  }
}

.fullChangelog {
  margin: 0 0 1rem
  color: var(--vp-c-text-2)
  font-size: 0.9rem
}
</style>
