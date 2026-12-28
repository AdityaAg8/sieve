#!/bin/bash
# Double-click to stop Sieve (port 3000).
pids=$(lsof -ti tcp:3000 -sTCP:LISTEN)
if [ -z "$pids" ]; then
  echo "Nothing is listening on port 3000."
  exit 0
fi
for pid in $pids; do
  case "$(ps -p "$pid" -o comm=)" in
    *node*|*next*|*[Pp]ython*) kill "$pid" && echo "Stopped process $pid." ;;
    *) echo "Process $pid on port 3000 is something else; left it running." ;;
  esac
done
