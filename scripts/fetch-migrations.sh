#!/usr/bin/env bash
# Fetch the database migrations from a monorepo ref into a directory, and nothing else.
#
#   scripts/fetch-migrations.sh <git-ref|dir:path> <out-dir> [repo-url]
#
# Since 1.68.1 in either layout: operate/supabase/migrations after the mono-repo's restructure, supabase/migrations up to
# 18.0.0. The list is MIGRATIONS in src/monorepo-layout.ts (tests/monorepo-layout.test.ts holds the two equal).
set -euo pipefail
migrations=(operate/supabase/migrations supabase/migrations)

ref="${1:?git ref or dir:<path> required}"
out="${2:?output directory required}"
repo="${3:-${TUTORS_REPO:-https://github.com/tutors-sdk/tutors-mono-repo.git}}"

mkdir -p "$out"
if [[ "$ref" == dir:* ]]; then
  src="${ref#dir:}"
  cp "$src"/*.sql "$out"/ 2>/dev/null || true
  echo "copied $(ls "$out" | wc -l | tr -d ' ') migration(s) from $src"
  exit 0
fi

# Under Git Bash on Windows mktemp gives /tmp/tmp.XXXX, which the native git.exe cannot open: hand it the Windows form.
native_path() { if command -v cygpath >/dev/null 2>&1; then cygpath -m "$1"; else printf '%s' "$1"; fi; }
work="$(native_path "$(mktemp -d)")"
trap 'rm -rf "$work"' EXIT
git init --quiet "$work"
git -C "$work" remote add origin "$repo"
git -C "$work" config core.sparseCheckout true
printf '%s/\n' "${migrations[@]}" > "$work/.git/info/sparse-checkout"
git -C "$work" fetch --quiet --depth 1 origin "$ref"
git -C "$work" checkout --quiet FETCH_HEAD
for dir in "${migrations[@]}"; do
  if [[ -d "$work/$dir" ]]; then cp "$work/$dir"/*.sql "$out"/ 2>/dev/null || true; break; fi
done
echo "fetched $(ls "$out" | wc -l | tr -d ' ') migration(s) from $ref ($(git -C "$work" rev-parse --short HEAD))"
