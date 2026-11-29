#!/usr/bin/env bash
set -o errexit -o nounset -o pipefail

readonly repository="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd)"
readonly ENV="security"
source "$repository/scripts/common.sh"

function stop() {
  pushd "$repository"
  compose_cmd down -v || true
  popd
}
trap stop EXIT

function main() {
    required_command npm

    pushd "$repository"

    npm_ci

    start_db_s3

    build_docker_image

    echo "::group::Run database migrations and seeds"
    npm run db:migrate
    NODE_ENV=development npm run db:seed:small
    echo "::endgroup::"

    echo "::group::Starting application"
    compose_cmd up -d --wait tarpisto
    echo "::endgroup::"

    echo "::group::Signing in through the mock OIDC provider"
    ZAP_AUTH_HEADER_VALUE=$(compose_cmd exec -T tarpisto \
      curl --silent --fail --location --cookie-jar - --output /dev/null http://tarpisto:9020/auth/signin |
      awk 'NF == 7 && $1 !~ /^# / { printf "%s=%s; ", $6, $7 }')
    if [[ "$ZAP_AUTH_HEADER_VALUE" != *better-auth.session_data=* ]]; then
      echo "::error::Sign-in did not return a session cookie: $ZAP_AUTH_HEADER_VALUE"
      return 1
    fi
    export ZAP_AUTH_HEADER_VALUE
    echo "::endgroup::"

    echo "::group::Running security scan"
    mkdir -p test-results

    echo "Tests started at $(date)"
    local status=0
    compose_cmd up --exit-code-from security security || status=$?
    compose_cmd cp security:/home/zap/security-report.md $repository/test-results/security-report.md
    echo "::endgroup::"

    if [[ "${GITHUB_ACTIONS:-}" == "true" ]]; then
      echo "::group::Report results"
      echo "$(cat $repository/test-results/security-report.md)" >> $GITHUB_STEP_SUMMARY
      echo "::endgroup::"
    fi

    popd
    return "${status}"
}

main "$@"