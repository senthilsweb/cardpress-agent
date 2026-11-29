# Deploy, check and roll back the agents

The agents are files in this repository; `ant apply` makes the platform match them, and CardPress is told what to use
through a **manifest**. The whole release order, with the web app and backups, is in CardPress's
[Release, back up and restore](https://github.com/senthilsweb/cardpress/blob/main/docs/release.md).

## Before

- `.env` holds `ANTHROPIC_API_KEY` and `ANTHROPIC_WORKSPACE_ID` (git-ignored).
- `ant` 2.x, `jq`, Node 24 and `fly`.
- Your `claude-lock.json` from the last deploy, in this folder. A first deploy has none.
- **If the content schema or the manifest version changed, deploy CardPress first.** An older app refuses the new
  manifest. The manifest is version 9, which needs CardPress `v0.9.0` or newer.

## 1. Check and look at the plan

```sh
git switch main && git pull --ff-only
npm ci && npm run check && npm test
set -a; . ./.env; set +a
export ANTHROPIC_CUSTOM_HEADERS="anthropic-workspace-id: $ANTHROPIC_WORKSPACE_ID"
ant apply --dry-run agents tiers environments vaults skills
```

Read the plan: only what you changed (and what references it) should be listed.

## 2. Apply and build the manifest

```sh
ant apply agents tiers environments vaults skills
mkdir -p ~/cardpress-manifests
scripts/build-manifest.sh ~/cardpress-manifests/manifest-$(date +%F-%H%M).json
```

Keep every manifest file outside the repository: it holds no secret, and it is the way back.

## 3. Give it to CardPress

```sh
fly secrets set -a APP "CARDPRESS_AGENT_MANIFEST=$(jq -c . ~/cardpress-manifests/manifest-….json)"   # restarts the app
curl -s https://APP.fly.dev/api/v1/info                                        # agent "ready": true
fly logs -a APP --no-tail | grep assistant: | tail -1
```

## 4. Record it

Copy `claude-lock.json` to a private place. It is git-ignored and is the only record of which agents are yours.

## 5. Try it

Start a **new** conversation (open ones keep their agent version). Each is paid.

## Tiers

`agents/` is the Standard tier. The others in `tiers/tiers.json` are the same agents on other models, generated into
`tiers/<id>/agents/` by `npm run tiers`; the check fails if one is stale, so edit `agents/` and generate. To offer
fewer tiers, leave `tiers` out of the apply (or name one folder, such as `tiers/strong`): the manifest lists only the
tiers that were applied. A brand's tier is set in CardPress, under Settings, Brand assistant.

## Roll back

Set the previous manifest on CardPress, as in step 3. It pins the earlier coordinator version, which names the earlier
writers and skills, and carries the earlier rubrics. Then revert the change in this repository and apply again, so the
files and the platform agree. Rolling back has not been needed yet, so it is untried.

## The vault key

The studio key the agents call CardPress with is stored by `scripts/add-vault-key.sh`. Replace it there if it is revoked.

## Traces

Trace export is set once in the Claude Console (Settings, OpenTelemetry), not here. The destination's headers choose the
project the traces are filed under.

## The GitHub workflow

`.github/workflows/check.yml` runs the type check, the tests and the generated-file check. It deploys nothing.
