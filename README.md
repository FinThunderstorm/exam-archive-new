# Tärpistö

Actually new exam archive. And a little bit more.

## Table of contents

- [Development](#development)
  - [Quick guide](#quick-guide)
  - [Other good to know commands](#other-good-to-know-commands)
  - [Needed tools and dependencies](#needed-tools-and-dependencies)
  - [Adding more test files](#adding-more-test-files)
  - [Seeding database with real data](#seeding-database-with-real-data)
- [Docker warning](#docker-warning)
- [Environment variables](#environment-variables)
- [License](#license)

## Development

### Quick guide

1. Run `start-local-env.sh`. This will set up development environment and runs all needed commands. Script will also tell if you are missing some tooling listed below.
2. _(OPTIONAL)_ If you want to test with realish users, set up `user-service` and make sure that there's a service for Tärpistö, might need to change the permission bits to `770`. By default, you sign in through the mock OIDC provider from `docker-compose.yml`, where you pick a role and membership from preset buttons (`docker/oidc-login.html`). Point `USER_SERVICE_URL` at your user-service to use it instead.
3. Then go to <http://127.0.0.1:9000>

### Other good to know commands

- `run-local-prod.sh` will start prod-like environment locally for testing Docker image. Logging in does not work there yet: the container can't reach the mock OIDC provider on the host.
- `run-security-scan.sh` runs ZAProxy's zap-full-scan.py against app. Mainly used in CI, but also working locally.
- `run-tests.sh` runs Playwright test suite against app.
- `seed-dev-db.sh` runs database seeds against local development database (full set; `npm run db:seed:small` seeds three courses, used by the security scan). Only needed if you want to have some development test data. Tests handles seeding itself.

### Needed tools and dependencies

- docker and docker-compose
- tmux
- curl
- shasum
- jq
- npm (start-local-env.sh will take care of this with nvm)
- Prettier formatter extension for your editor

### Adding more test files

By default, the local [Garage](https://garagehq.deuxfleurs.fr/) S3 is seeded with one PDF and one JPG. You can just upload more files, or see `docker/garage.Dockerfile` and `docker/garage-docker-entrypoint.sh` for how to add more files to the Garage image we build. If you add a file, you can then modify `seeds/exams.js` with the correct file name. Make the file an uuidv4 or something.

### Seeding database with real data

1. Run `seed-dev-db.sh`. This will handle seeding development database with real-like data. All test processes handles this process itself and is not dependant of development database.

## Docker warning

The `.dockerignore` is configured to work as a whitelist so if you add new files or folders which you want to include in the Docker image, update [`.dockerignore`](https://github.com/TKOaly/exam-archive-new/blob/master/.dockerignore).

## Environment variables

| Key                       | Value                                                                                                                                                                                               | Needed for                   | Example                                                                                 |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- | --------------------------------------------------------------------------------------- |
| `PORT`                    | Port where Next.js app process will be running                                                                                                                                                      | App                          | `9000` for dev, `9010` for tests, `9020` for security tests, `9030` for local prod-like |
| `NODE_ENV`                | NODE_ENV tells Next.js in which kind of environment app is runned. `development` is enforced in dev and `production` is enforced in prod.                                                           | App                          | `development` for dev, `production` for prod                                            |
| `APP_ENV`                 | APP_ENV defines if selected app functions allowed in current environment. For example this is used to limit `/admin` to dev only. Created because Next.js enforces NODE_ENV values in dev and prod. | App                          | `development` for dev, `production` for prod                                            |
| `PG_CONNECTION_STRING`    | Database connection string                                                                                                                                                                          | Storing course and exam info | `postgresql://tarpisto:tarpisto@tarpisto:5432/tarpisto`                                 |
| `USER_SERVICE_SERVICE_ID` | The UUID that you've assigned to this service in `user-service`                                                                                                                                     | Logging in, auth             | `11188b9c-9534-4faf-8355-60973b720647`                                                  |
| `USER_SERVICE_URL`        | The address of the user service. Locally defaults to the mock OIDC provider from `docker-compose.yml`, where you sign in with preset role and membership buttons. | Logging in, auth             | `http://127.0.0.1:8080`                                                                 |
| `USER_SERVICE_SECRET`     | The secret value that you've assigned to this service in `user-service`.                                                                                                                            | Logging in, auth             | `catlike-meringue-tying-PASTERN-bed-simply`                                             |
| `AUTH_URL`                | Public url of the deployment, used for the OAuth callback url. Falls back to `NEXTAUTH_URL`.                                                                                                        | Logging in, auth             | `http://127.0.0.1:9000`                                                                 |
| `AUTH_SECRET`             | Secret for encrypting session cookies. Falls back to `NEXTAUTH_SECRET`.                                                                                                                                 | Logging in, auth             | `catlike-meringue-tying-PASTERN-bed-simply`                                             |
| `AWS_REGION`              | Used AWS region where resources are                                                                                                                                                                 | Storing exam files           | `eu-west-1`                                                                             |
| `AWS_ACCESS_KEY_ID`       | Your AWS access key's ID                                                                                                                                                                            | Storing exam files           | `GK000000000000000000000000` (local Garage)                                             |
| `AWS_SECRET_ACCESS_KEY`   | Your AWS secret access key                                                                                                                                                                          | Storing exam files           | `0` × 64 (local Garage)                                                                 |
| `AWS_S3_ENDPOINT`         | Url used to communicate with S3                                                                                                                                                                     | Storing exam files           | `http://s3:9001`                                                                        |
| `AWS_S3_BUCKET_ID`        | ID of used S3 bucket                                                                                                                                                                                | Storing exam files           | `tarpisto-local`                                                                        |
| `OTEL_SERVICE_NAME`       | Service name used when handling OpenTelemetry logs                                                                                                                                                  | Logging                      | `tarpisto`                                                                              |
| `OTEL_ENDPOINT`           | Endpoint used to sent OpenTelemetry logs                                                                                                                                                            | Logging                      | `http://opentelemetryendpoint`                                                          |
| `OTEL_AUTHORIZATION`      | Authorization key used to sent OpenTelemetry logs                                                                                                                                                   | Logging                      | `authorizationkey`                                                                      |

## License

MIT, see LICENSE file for details.
