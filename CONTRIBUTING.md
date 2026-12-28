# Contributing to the Neon Hub website

Please follow the [Code of Conduct](./CODE_OF_CONDUCT.md).

Needs Node.js 24+ and pnpm.

```sh
cd website
pnpm install
pnpm dev     # local server
pnpm test    # lint and build
```

The build caches GitHub release data in `website/.cache`.
Set `GITHUB_TOKEN` to avoid API rate limits, and run `pnpm refresh:releases` to update the cache.
