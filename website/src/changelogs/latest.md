---
image: /img/social.png
title: Latest Changelog
description: Changelog of the latest version of iKKi.
outline: false
lastUpdated: false
editLink: false
---

<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter, withBase } from 'vitepress'
import { Octokit } from '@octokit/rest'
import { data as built } from '../.vitepress/theme/data/release.data'

const router = useRouter()

onMounted(async () => {
  try {
    const octokit = new Octokit()
    const { data } = await octokit.repos.getLatestRelease({
      owner: 'addynoven',
      repo: 'ikki',
    })

    // A release newer than the last site build has no page here yet.
    if (built.stable.tag_name === data.tag_name)
      router.go(withBase(`/changelogs/${data.tag_name}`))
    else
      window.location.replace(data.html_url)
  } catch (error) {
    console.error('Failed to fetch latest release:', error)
    // Fallback to changelogs index on error
    router.go(withBase('/changelogs/'))
  }
})
</script>

<div style="text-align: center; padding: 2rem;">
  <p>Redirecting to the latest changelog...</p>
</div>
