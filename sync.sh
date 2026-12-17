#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
test -z "$(git status --porcelain)" || { echo '작업 중인 파일을 먼저 확인하고 커밋하세요.'; exit 1; }
case "$(git remote get-url --push origin)" in
https://github.com/barodaum-cmd/rivercenmoim.git|git@github.com:barodaum-cmd/rivercenmoim.git) ;;
*) echo '원격 주소를 확인하세요.'; exit 1;;
esac
git fetch origin main
git merge --no-edit origin/main
node check.mjs
(cd community && npm run build && npm run validate)
git push origin HEAD:main
test "$(git rev-parse HEAD)" = "$(git ls-remote origin refs/heads/main | cut -f1)"
