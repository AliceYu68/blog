#!/usr/bin/env bash
# From Zero to a Project Key with the Vectoree CLI
# https://blog.vectoree.ai/posts/vectoree-cli-project-key-workflow/
#
# This file has no key. Setup, on your machine:
#   npx @vectoree/cli login
#   npx @vectoree/cli link
# Headless: npx @vectoree/cli login --use-device-code
#   or export VECTOREE_API_KEY (placeholder form: sk-ve-v1-your-key).
# link writes a scoped key under .vectoree/. Do not commit that directory.
#
# Setup is done when both of these succeed:
#   npx @vectoree/cli whoami
#   npx @vectoree/cli ai chat "ping"

set -euo pipefail

echo 'npx @vectoree/cli whoami'
echo 'npx @vectoree/cli ai chat "ping"'

if [[ "${1:-}" != "--run" ]]; then
  echo "Printed only. Pass --run to execute. No key is stored in this file."
  exit 0
fi

if [[ "${VECTOREE_API_KEY:-}" == "sk-ve-v1-your-key" ]]; then
  echo "VECTOREE_API_KEY is still the placeholder. Set a real key locally; do not commit it." >&2
  exit 1
fi

npx @vectoree/cli whoami
npx @vectoree/cli ai chat "ping"
