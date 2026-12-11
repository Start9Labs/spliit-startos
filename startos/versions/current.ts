import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.30.0:3',
  releaseNotes: {
    en_US: 'Fixed a hang that could keep Spliit from starting or stopping.',
    es_ES:
      'Se corrigió un bloqueo que podía impedir el inicio o la detención de Spliit.',
    de_DE:
      'Behebt einen Fehler, durch den Spliit beim Starten oder Stoppen hängen bleiben konnte.',
    pl_PL:
      'Naprawiono błąd, który mógł powodować zawieszanie się Spliit podczas uruchamiania lub zatrzymywania.',
    fr_FR:
      'Correction d’un blocage qui pouvait empêcher le démarrage ou l’arrêt de Spliit.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
