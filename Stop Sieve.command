#!/bin/bash
# Double-click to stop Sieve (port 3000).
cd "$(dirname "$0")" || exit 1
# True when process $1 runs from this folder.
mine() {
  case "$(lsof -a -p "$1" -d cwd -Fn 2>/dev/null | sed -n 's/^n//p')/" in
    "$(pwd -P)"/*) return 0 ;;
    *) return 1 ;;
  esac
}

pids=$(lsof -ti tcp:3000 -sTCP:LISTEN)
if [ -z "$pids" ]; then
  echo "Nothing is listening on port 3000."
  exit 0
fi
for pid in $pids; do
  if mine "$pid"; then
    kill "$pid" && echo "Stopped process $pid."
  else
    echo "Process $pid on port 3000 is something else; left it running."
  fi
done
