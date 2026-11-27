#!/usr/bin/env bash
# Stores a CardPress API key in the social-card vault, for the MCP address the coordinator uses. Make the key in
# CardPress (Account settings, API keys), then run this. If the clipboard holds the key it is used; otherwise a box
# opens to paste it into (hidden as you type). The key is checked against the server and stored, and the clipboard is
# cleared. It is never shown or written to a file. macOS only.
#
#   scripts/add-vault-key.sh
set -euo pipefail
cd "$(dirname "$0")/.."
set -a; . ./.env; set +a
export ANTHROPIC_CUSTOM_HEADERS="anthropic-workspace-id: $ANTHROPIC_WORKSPACE_ID"

MCP_URL=$(sed -n 's/.*name: cardpress, url: "\(.*\)".*/\1/p' agents/social-card-coordinator.md)
export MCP_URL
vault=$(jq -r '.resources["./vaults/social-card.yaml"].id' claude-lock.json)
CARDPRESS_MCP_KEY=$(pbpaste | tr -d '[:space:]')
case "$CARDPRESS_MCP_KEY" in
  cpk_*) ;;
  *) # copying the command itself replaces the key on the clipboard, so ask for it
     CARDPRESS_MCP_KEY=$(osascript -e 'text returned of (display dialog "Paste the CardPress API key for '"$MCP_URL"'" default answer "" with hidden answer with title "social-card vault" giving up after 300)' 2>/dev/null | tr -d '[:space:]') || CARDPRESS_MCP_KEY="" ;;
esac
case "$CARDPRESS_MCP_KEY" in
  cpk_????????????????????*) ;;
  *) echo "No CardPress key was given (it starts with cpk_). Nothing was stored." >&2; exit 1 ;;
esac
export CARDPRESS_MCP_KEY

# does the server accept it? The header goes through a file descriptor, so the key is not in the process list
code=$(curl -sS -m 20 -o /dev/null -w '%{http_code}' "$MCP_URL" \
  -H @<(printf 'Authorization: Bearer %s\n' "$CARDPRESS_MCP_KEY") \
  -H "Content-Type: application/json" -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"key-check","version":"1"}}}')
[ "$code" = 200 ] || { echo "$MCP_URL answered $code to that key. Nothing was stored." >&2; exit 1; }

id=$(ant beta:vaults:credentials list --vault-id "$vault" --format jsonl 2>/dev/null |
  jq -r --arg u "$MCP_URL" 'select(.auth.mcp_server_url == $u and .archived_at == null) | .id' | head -1)
if [ -n "$id" ]; then
  jq -n '{auth: {type: "static_bearer", token: env.CARDPRESS_MCP_KEY}}' |
    ant beta:vaults:credentials update --vault-id "$vault" --credential-id "$id" --transform id -r
else
  jq -n '{display_name: "CardPress MCP key", auth: {type: "static_bearer", mcp_server_url: env.MCP_URL, token: env.CARDPRESS_MCP_KEY}}' |
    ant beta:vaults:credentials create --vault-id "$vault" --transform id -r
fi
printf '' | pbcopy
echo "Stored in vault $vault for $MCP_URL. The clipboard was cleared."
