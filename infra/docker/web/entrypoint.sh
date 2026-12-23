#!/bin/sh
# Install node_modules into the named volume when it is empty or the lockfile changed.
set -eu
stamp=node_modules/.lock-hash
install_if_needed() {
  want=$(sha256sum package-lock.json | cut -d' ' -f1)
  have=$(cat "$stamp" 2>/dev/null || true)
  if [ "$want" != "$have" ]; then
    echo "web: installing dependencies (npm ci)" >&2
    npm ci >&2
    echo "$want" > "$stamp"
  fi
}
if [ -f package-lock.json ]; then
  # web, preview and one-off containers share the volume: only one installs at a time.
  exec 9>/home/app/.npm/install.lock
  flock 9
  install_if_needed
  exec 9>&-
fi
exec "$@"
