#!/bin/bash
# Run in Terminal to upload through the Mac's normal network and Git permissions.
set -euo pipefail
project_dir="$(cd "$(dirname "$0")/.." && pwd)"
repository_url='https://github.com/afamousturtle/synthetic-learning.git'

if ! command -v gh >/dev/null 2>&1 || ! git lfs version >/dev/null 2>&1; then
  if ! command -v brew >/dev/null 2>&1; then
    echo 'Install GitHub CLI and Git LFS before running this script.' >&2
    exit 1
  fi
  command -v gh >/dev/null 2>&1 || brew install gh
  git lfs version >/dev/null 2>&1 || brew install git-lfs
fi
if ! gh auth status --hostname github.com >/dev/null 2>&1; then
  gh auth login --hostname github.com --git-protocol https --web
fi
# Use a fresh checkout to preserve any commits already in the GitHub repository.
upload_dir="$(mktemp -d /private/tmp/synthetic-learning-upload.XXXXXX)"
echo "Preparing upload in $upload_dir/repository"
gh repo clone afamousturtle/synthetic-learning "$upload_dir/repository"
cd "$upload_dir/repository"
git lfs install --local
rsync -a --exclude='.git' --exclude='.DS_Store' --exclude='.env' --exclude='.env.*' "$project_dir/" ./
git add --all
if ! git diff --cached --quiet; then
  account_login="$(gh api user --jq .login)"
  git -c "user.name=$account_login" -c "user.email=$account_login@users.noreply.github.com" commit -m 'Upload Cognova Synthetic Learning website and interviews'
fi
# Provide credentials for this push without changing global Git configuration.
git -c 'credential.https://github.com.helper=!gh auth git-credential' push origin HEAD
echo 'Uploaded successfully: https://github.com/afamousturtle/synthetic-learning'
