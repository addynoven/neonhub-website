import type { Release } from '../../config/releaseData'
import { onMounted, shallowRef } from 'vue'
import { data } from '../data/release.data'

// The site is static, so the newest release is asked from GitHub in the browser.
// The release found at build time is shown until then, and stays if GitHub cannot be reached.
let request: Promise<Release | undefined> | undefined

async function fetchLatest(): Promise<Release | undefined> {
  try {
    const response = await fetch('https://api.github.com/repos/addynoven/NeonHub/releases/latest')
    return response.ok ? await response.json() as Release : undefined
  }
  catch {
    return undefined
  }
}

export function useLatestRelease() {
  const release = shallowRef<Release>(data.stable)

  onMounted(async () => {
    request ||= fetchLatest()
    release.value = await request ?? data.stable
  })

  return release
}
