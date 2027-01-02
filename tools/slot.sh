#!/bin/bash
# Run one publishing slot for real and print the matching keys of queue/published.json. Usage: bash tools/slot.sh <id fragment>
R=repos/djaliljojo2023-ai/social-assets/actions; cd "$(dirname "$0")/.." || exit 1
old=$(gh api "$R/workflows/publish.yml/runs?event=workflow_dispatch&per_page=1" --jq '.workflow_runs[0].id')
gh api -X POST $R/workflows/publish.yml/dispatches -f ref=main -f 'inputs[dry_run]=0' || exit 1
for n in $(seq 90); do sleep 4
  read -r id st c < <(gh api "$R/workflows/publish.yml/runs?event=workflow_dispatch&per_page=1" --jq '.workflow_runs[0]|"\(.id) \(.status) \(.conclusion)"')
  [ "$id" != "$old" ] && [ "$st" = completed ] && break
done
echo "$id $st $c"; git pull -q --rebase
python3 - "$1" <<'PY'
import json, sys
print([k for k in json.load(open('queue/published.json')) if sys.argv[1] in k])
PY
