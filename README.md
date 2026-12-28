<div align="center">

<img src="./.github/assets/logo.png" alt="Neon Hub logo" width="96"/>

# Neon Hub website

<https://addynoven.github.io/NeonHub/>

The website of [Neon Hub](https://github.com/addynoven/NeonHub): manga, novels and anime in one Android app.

</div>

## Develop

Needs Node.js 24+ and pnpm.

```sh
cd website
pnpm install
pnpm dev
```

## Publish

```sh
./deploy.sh
```

It builds the site and force-pushes only the built files to the orphan `gh-pages` branch of `addynoven/NeonHub`, which GitHub Pages serves.
No GitHub Actions are used.
The download buttons ask GitHub for the newest release in the visitor's browser, so a new app release needs no rebuild.
Run the script again to add the release to the changelog pages.

## Credits

Based on the [Mihon website](https://github.com/mihonapp/website) by the Mihon Open Source Project.

## License

[Mozilla Public License 2.0](./LICENSE).
Copyright © 2024 The Mihon Open Source Project, and Neon Hub contributors.
