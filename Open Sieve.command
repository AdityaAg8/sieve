#!/bin/bash
# Double-click to start Sieve.
cd "$(dirname "$0")" || exit 1
export PATH="/opt/homebrew/opt/node@24/bin:/opt/homebrew/bin:$PATH"
url="http://localhost:3000/"

if curl -s -o /dev/null "$url"; then
  echo "Already running at $url - opening browser only."
  open "$url"
  exit 0
fi

cd web || exit 1
(sleep 6 && open "$url") &
exec npm run dev
