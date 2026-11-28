#!/usr/bin/env bash
# Writes agent-manifest.json: everything CardPress needs to start a session.
# Ids come from claude-lock.json (written by `ant apply`), rubric texts from
# rubrics/. Point CardPress at the result with CARDPRESS_AGENT_MANIFEST.
#
#   scripts/build-manifest.sh            # writes ./agent-manifest.json
#   scripts/build-manifest.sh out.json   # writes elsewhere
set -euo pipefail
cd "$(dirname "$0")/.."

out="${1:-agent-manifest.json}"
lock="claude-lock.json"
[ -f "$lock" ] || { echo "No $lock: run 'ant apply' first (see README)." >&2; exit 1; }

id() {
  local v
  v=$(jq -r --arg k "$1" '.resources[$k].id // empty' "$lock")
  [ -n "$v" ] || { echo "$1 is not in $lock: apply it first." >&2; exit 1; }
  printf '%s' "$v"
}

mcp_url=$(sed -n 's/.*name: cardpress, url: "\(.*\)".*/\1/p' agents/social-card-coordinator.md)
[ -n "$mcp_url" ] || { echo "Could not read the MCP address from agents/social-card-coordinator.md." >&2; exit 1; }
for f in agents/*.md; do
  grep -q "name: cardpress, url: \"$mcp_url\"" "$f" || { echo "$f does not use the same MCP address as the coordinator." >&2; exit 1; }
done

node schema/build.ts --check || exit 1
# the tiers that were applied; Standard is agent_id
tiers=$(node scripts/tiers.ts --manifest "$lock")
schema="schema/out/content.schema.json"

jq -n \
  --arg agent "$(id ./agents/social-card-coordinator.md)" \
  --arg version "$(jq -r '.resources["./agents/social-card-coordinator.md"].version // ""' "$lock")" \
  --arg env "$(id ./environments/social-card.yaml)" \
  --arg vault "$(id ./vaults/social-card.yaml)" \
  --arg mcp "$mcp_url" \
  --rawfile post rubrics/post.md \
  --rawfile article rubrics/article.md \
  --rawfile postStyle skills/linkedin-post/house-style.md \
  --rawfile postRules skills/linkedin-post/SKILL.md \
  --rawfile articleStyle skills/article/house-style.md \
  --rawfile articleRules skills/article/SKILL.md \
  --rawfile greetingStyle skills/greeting/house-style.md \
  --rawfile greetingRules skills/greeting/SKILL.md \
  --slurpfile schema "$schema" \
  --argjson tiers "$tiers" \
  '# what CardPress shows beside a brand'"'"'s own guide: no front matter, no comments
  def shown: sub("^---\n[\\s\\S]*?\n---\n\\s*"; "") | gsub("<!--[\\s\\S]*?-->\n?"; "");
  {
    version: 9,
    schema_version: $schema[0]["x-schemaVersion"],
    schema: $schema[0],
    agent_id: $agent,
    agent_version: $version,
    tiers: $tiers,
    environment_id: $env,
    vault_id: $vault,
    mcp_server_url: $mcp,
    guides: {
      post:     {ours: ($postStyle | shown),     fixed: ($postRules | shown)},
      article:  {ours: ($articleStyle | shown),  fixed: ($articleRules | shown)},
      greeting: {ours: ($greetingStyle | shown), fixed: ($greetingRules | shown)}
    },
    outcomes: {
      post:    {description: "Write a LinkedIn post and store it in the post draft.",  rubric: $post,    max_iterations: 3, pass_mark: 80},
      article: {description: "Write an article and store it in the article draft.",       rubric: $article, max_iterations: 3, pass_mark: 80}
    }
  }' > "$out"

echo "Wrote $out"
