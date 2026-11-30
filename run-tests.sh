#!/usr/bin/env bash
set -o errexit -o nounset -o pipefail

readonly repository="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd)"
readonly ENV="test"
source "$repository/scripts/common.sh"

function stop() {
  pushd "$repository"
  compose_cmd --profile test down -v || true
  popd
}
trap stop EXIT

function main() {
    required_command npm

    pushd "$repository"

    npm_ci

    echo "::group::Lint and typecheck"
    npx biome check
    npx next typegen
    npx tsc --noEmit
    echo "::endgroup::"

    start_db_s3

    echo "::group::Starting Playwright browsers"
    export PLAYWRIGHT_VERSION="$(node -p "require('@playwright/test/package.json').version")"
    compose_cmd up -d --wait playwright
    export PW_TEST_CONNECT_WS_ENDPOINT="ws://$(compose_cmd port playwright 3000)/"
    export PW_TEST_CONNECT_EXPOSE_NETWORK="<loopback>"
    echo "::endgroup::"

    get_environment_variables

    build_app

    echo "::group::Running tests"
    npm run test -- "$@"
    echo "::endgroup::"

    popd
}

main "$@"