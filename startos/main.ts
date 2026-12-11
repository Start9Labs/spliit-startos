import { storeJson } from './fileModels/store.json'
import { i18n } from './i18n'
import { sdk } from './sdk'
import { postgresDb, postgresPort, postgresUser, uiPort } from './utils'

export const main = sdk.setupMain(async ({ effects }) => {
  console.info(i18n('Starting Spliit!'))

  // Read stored configuration
  const postgresPassword = await storeJson
    .read((s) => s.postgresPassword)
    .const(effects)

  // Create PostgreSQL subcontainer
  const postgresSub = sdk.SubContainer.of(
    effects,
    { imageId: 'postgres' },
    sdk.Mounts.of().mountVolume({
      volume: sdk.volumes.db,
      subpath: null,
      mountpoint: '/var/lib/postgresql',
      readonly: false,
    }),
    'postgres-sub',
  )

  // Create Spliit app subcontainer
  const appSub = sdk.SubContainer.of(
    effects,
    { imageId: 'main' },
    sdk.Mounts.of(),
    'spliit-sub',
  )

  // Database connection string - use localhost since daemons share the network
  const databaseUrl = `postgresql://${postgresUser}:${postgresPassword ?? ''}@127.0.0.1:${postgresPort}/${postgresDb}`

  return sdk.Daemons.of(effects)
    .addDaemon('postgres', {
      subcontainer: postgresSub,
      exec: {
        command: sdk.useEntrypoint(['-c', 'listen_addresses=127.0.0.1']),
        env: {
          POSTGRES_USER: postgresUser,
          POSTGRES_PASSWORD: postgresPassword ?? '',
          POSTGRES_DB: postgresDb,
        },
      },
      ready: {
        display: i18n('Database'),
        fn: async (signal) => {
          const { exitCode } = await postgresSub.exec(
            [
              'pg_isready',
              '-U',
              postgresUser,
              '-d',
              postgresDb,
              '-h',
              '127.0.0.1',
            ],
            { abort: signal },
          )

          if (exitCode !== 0) {
            return {
              result: 'starting',
              message: i18n('Waiting for PostgreSQL to be ready'),
            }
          }
          return {
            result: 'success',
            message: i18n('PostgreSQL is ready'),
          }
        },
      },
      requires: [],
    })
    .addDaemon('spliit', {
      subcontainer: appSub,
      exec: {
        command: sdk.useEntrypoint(),
        env: {
          POSTGRES_PRISMA_URL: databaseUrl,
          POSTGRES_URL_NON_POOLING: databaseUrl,
          NEXT_TELEMETRY_DISABLED: '1',
        },
      },
      ready: {
        display: i18n('Web Interface'),
        gracePeriod: 60000,
        fn: () =>
          sdk.healthCheck.checkPortListening(effects, uiPort, {
            successMessage: i18n('Spliit is ready'),
            errorMessage: i18n('Spliit is not ready'),
          }),
      },
      requires: ['postgres'],
    })
})
