#!/usr/bin/env bash
# What a conversation cost: one managed session is one conversation. Prints the session's cumulative list cost, running
# time and tokens, and each thread's (the coordinator and the writers), and appends a row to private/costs.csv.
#
#   scripts/session-cost.sh <session-id> [label]
#
# List cost is at public rates, rounded to the cent, and includes session running time; thread costs do not add up to
# it. Reading it costs nothing.
set -euo pipefail
cd "$(dirname "$0")/.."

sid="${1:-}"; label="${2:-}"
[ -n "$sid" ] || { sed -n '2,8p' "$0" | sed 's/^# \{0,1\}//'; exit 2; }

session=$(ant beta:sessions retrieve --session-id "$sid" --format json)
cents=$(jq -r '.usage.list_cost.amount // empty' <<<"$session")
[ -n "$cents" ] || { echo "The session reports no cost yet." >&2; exit 1; }
seconds=$(jq -r '.usage.active_seconds // 0' <<<"$session")

echo "Session $sid  ($(jq -r '.status // "?"' <<<"$session"))"
awk -v c="$cents" -v s="$seconds" 'BEGIN { printf "List cost:    $%.2f\nRunning time: %.0f s\n", c / 100, s }'
echo "Usage:"
jq '.usage | del(.list_cost, .active_seconds, .budget)' <<<"$session"
echo "By thread:"
ant beta:sessions:threads list --session-id "$sid" --format jsonl |
  jq -r '"  \(.agent.name // .agent_name // .id): $\(((.usage.list_cost.amount // "0") | tonumber) / 100)"'

mkdir -p private
[ -f private/costs.csv ] || echo "at,session,label,list_cost_usd,active_seconds" > private/costs.csv
printf '%s,%s,%s,%s,%s\n' "$(date -u +%FT%TZ)" "$sid" "${label//,/ }" "$(awk -v c="$cents" 'BEGIN { printf "%.2f", c / 100 }')" "$seconds" >> private/costs.csv
echo "Recorded in private/costs.csv"
