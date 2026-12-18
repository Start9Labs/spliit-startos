import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.30.0:4',
  releaseNotes: {
    en_US:
      'Updated the bundled Node.js to 26.15.1, fixing CVE-2026-143945 and the December 2026 Node.js security vulnerabilities.',
    es_ES:
      'Se actualizó Node.js incluido a 26.15.1, lo que corrige CVE-2026-143945 y las vulnerabilidades de seguridad de Node.js de diciembre de 2026.',
    de_DE:
      'Das mitgelieferte Node.js wurde auf 26.15.1 aktualisiert; behebt CVE-2026-143945 und die Node.js-Sicherheitslücken vom Dezember 2026.',
    pl_PL:
      'Zaktualizowano dołączony Node.js do wersji 26.15.1, co naprawia CVE-2026-143945 oraz luki bezpieczeństwa Node.js z grudnia 2026.',
    fr_FR:
      'Mise à jour de Node.js inclus vers 26.15.1, corrigeant CVE-2026-143945 et les vulnérabilités de sécurité Node.js de décembre 2026.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
