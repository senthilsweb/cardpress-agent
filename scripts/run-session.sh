#!/usr/bin/env bash
# Starts one test session against the deployed agents, without CardPress's
# chat. Use it to check a change to an agent, a skill or a rubric.
#
#   scripts/run-session.sh chat    <profileId> <draftId> "change the title to ..."
#   scripts/run-session.sh post    <profileId> <draftId> notes.txt
#   scripts/run-session.sh article <profileId> <draftId> notes.md
#
# `post` and `article` start an outcome graded with the rubric; `chat` sends an
# ordinary message about the post draft. Sources are text or Markdown files.
# The session uses the vault in claude-lock.json, so the agent acts as whoever
# owns the key stored there. Each session is capped at $2. A publish_post call
# waits for approval: answer it with `ant beta:sessions connect <session-id>`.
set -euo pipefail
cd "$(dirname "$0")/.."

usage() { sed -n '2,13p' "$0" | sed 's/^# \{0,1\}//'; exit 2; }
mode="${1:-}"; profile="${2:-}"; draft="${3:-}"; arg="${4:-}"
case "$mode" in chat|post|article) ;; *) usage ;; esac
[ -n "$profile" ] && [ -n "$draft" ] && [ -n "$arg" ] || usage

manifest=$(mktemp)
trap 'rm -f "$manifest"' EXIT
scripts/build-manifest.sh "$manifest" >/dev/null

agent=$(jq -r .agent_id "$manifest")
env=$(jq -r .environment_id "$manifest")
vault=$(jq -r .vault_id "$manifest")

post="(none)"; article="(none)"; viewing=post; write="(none)"
case "$mode" in
  chat)    post="$draft" ;;
  post)    post="$draft"; write=post ;;
  article) article="$draft"; viewing=article; write=article ;;
esac

# The same blocks CardPress sends. No card block: the agent reads it with get_design.
context="<studio>
profileId: $profile
conversationId: test
viewing: $viewing
post: $post
article: $article
write: $write
</studio>"

if [ "$mode" = chat ]; then
  event=$(jq -n --arg t "$context

$arg" '{type: "user.message", content: [{type: "text", text: $t}]}')
else
  [ -f "$arg" ] || { echo "$arg is not a file." >&2; exit 2; }
  case "$arg" in *.md) kind=md ;; *) kind=text ;; esac
  name=$(basename "$arg" | tr -d '"<>')
  # a source is data: the studio's block names inside it are made harmless
  src=$(sed -E 's#<(/?)(studio|notes|card|changes|source)#<\\\1\2#g' "$arg")
  event=$(jq -n --arg c "$context" --arg s "$src" --arg k "$kind" --arg n "$name" --arg w "$mode" \
    --argjson o "$(jq --arg m "$mode" '.outcomes[$m]' "$manifest")" '{
    type: "user.define_outcome",
    description: ($c + "\n<source id=\"s1\" kind=\"" + $k + "\" name=\"" + $n + "\" untrusted=\"true\">\n" + $s + "\n</source>\n\nWrite the " + $w + " from this source.\n\n" + $o.description),
    rubric: {type: "text", content: $o.rubric},
    max_iterations: $o.max_iterations
  }')
fi

body=$(jq -n --arg a "$agent" --arg e "$env" --arg v "$vault" --arg m "$mode" --argjson ev "$event" '{
  agent: $a, environment_id: $e, vault_ids: [$v],
  title: ("cardpress-agent test: " + $m),
  budget: {type: "limit", max_list_cost: {amount: "200", currency: "USD"}},
  initial_events: [$ev]
}')

sid=$(ant beta:sessions create --transform id -r <<<"$body")
echo "Session $sid"
echo "Follow it:  ant beta:sessions connect $sid"
echo "Its cost, once it has finished:  scripts/session-cost.sh $sid $mode"
ant beta:sessions:events stream --session-id "$sid"
