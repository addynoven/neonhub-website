#!/usr/bin/env bash
# Build the site and publish only the built files to the gh-pages branch of addynoven/NeonHub.
# The push is a single orphan commit from a throwaway repository, so no other branch is touched.
set -euo pipefail

root=$(cd "$(dirname "$0")" && pwd)
remote=${PAGES_REMOTE:-https://github.com/addynoven/NeonHub.git}

export GITHUB_TOKEN=${GITHUB_TOKEN:-$(gh auth token)}
cd "$root/website"
pnpm install --frozen-lockfile
pnpm refresh:releases
pnpm build

out=$(mktemp -d)
trap 'rm -rf "$out"' EXIT
cp -a dist/. "$out/"
touch "$out/.nojekyll"

name=$(git -C "$root" config user.name)
email=$(git -C "$root" config user.email)
cd "$out"
git init -q -b gh-pages
git add -A
git -c user.name="$name" -c user.email="$email" commit -qm "Publish site from $(git -C "$root" rev-parse --short HEAD)"
git -c credential.helper= -c 'credential.helper=!gh auth git-credential' push -f "$remote" gh-pages:gh-pages
