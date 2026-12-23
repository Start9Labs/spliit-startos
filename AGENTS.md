# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **Keep Postgres's `listen_addresses=127.0.0.1`.** Dropping it looks harmless, but the image's default listens beyond the service's own network namespace.
- **New persistent state goes in the database or `store.json`.** The app container mounts no volume.
