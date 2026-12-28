#!/bin/bash
# Double-click to start Sieve.
cd "$(dirname "$0")" || exit 1
export PATH="/opt/homebrew/opt/node@24/bin:/opt/homebrew/bin:$PATH"
url="http://localhost:3000/"

# True when process $1 runs from this folder.
mine() {
  case "$(lsof -a -p "$1" -d cwd -Fn 2>/dev/null | sed -n 's/^n//p')/" in
    "$(pwd -P)"/*) return 0 ;;
    *) return 1 ;;
  esac
}

for pid in $(lsof -ti tcp:3000 -sTCP:LISTEN); do
  if mine "$pid"; then
    echo "Already running at $url - opening browser only."
    open "$url"
    exit 0
  fi
  echo "Port 3000 is used by another program (process $pid). Stop it first." >&2
  exit 1
done

cd web || exit 1
(sleep 6 && open "$url") &
exec npm run dev
