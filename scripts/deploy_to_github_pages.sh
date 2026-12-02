#!/bin/bash
# Upload the project, enable Pages, and trigger deployment through GitHub Actions.
set -euo pipefail
project_dir="$(cd "$(dirname "$0")/.." && pwd)"
bash "$project_dir/scripts/upload_to_github.sh"
repo='afamousturtle/synthetic-learning'
if gh api "repos/$repo/pages" --silent 2>/dev/null; then
  gh api --method PUT "repos/$repo/pages" -f build_type=workflow --silent
else
  gh api --method POST "repos/$repo/pages" -f build_type=workflow --silent
fi
default_branch="$(gh repo view "$repo" --json defaultBranchRef --jq '.defaultBranchRef.name')"
gh workflow run deploy-pages.yml --repo "$repo" --ref "$default_branch"
echo 'Deployment requested. Follow progress at:'
echo 'https://github.com/afamousturtle/synthetic-learning/actions'
echo 'After deployment succeeds, the website will be at:'
echo 'https://afamousturtle.github.io/synthetic-learning/'
