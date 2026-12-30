# Roadmap

The roadmap is ordered so that the app becomes usable early, while voice and richer memory build on a stable text runtime.

## Milestone 0 — Product foundation
- [x] Inspect Amy-Smith's public architecture and documented capabilities.
- [x] Create this project's product specification.
- [x] Define process boundaries, privacy and permission principles.
- [ ] Choose the initial visual identity and application name treatment.
- [ ] Confirm project license before the first distributable release.

## Milestone 1 — Windows desktop shell
- [ ] Electron + React + TypeScript skeleton.
- [ ] Secure preload and typed IPC.
- [ ] Setup wizard and local app data directory.
- [ ] Secure Discord token storage.
- [ ] Runtime start/stop/status and structured logs.
- [ ] Windows installer build.

**Exit criteria:** the app opens on Windows, saves settings securely, starts/stops a placeholder runtime and displays its status.

## Milestone 2 — Discord text MVP
- [ ] Discord bot connection and connection test.
- [ ] Guild/channel discovery for the bot's accessible servers.
- [ ] Persona editor.
- [ ] Trigger rules: mention, alias, reply-to-bot, selected channels.
- [ ] Ollama connection and model selection.
- [ ] Natural text conversation with bounded channel history.
- [ ] Cooldowns, anti-loop protections and permission checks.

**Exit criteria:** a configured bot answers only where and when it is supposed to, using a local Ollama model.

## Milestone 3 — Persistent memory and relationships
- [ ] SQLite database and migrations.
- [ ] Per-guild user profiles and opt-out.
- [ ] Memory extraction with source and confidence.
- [ ] User-facing view/delete commands.
- [ ] Relationship events: conflict, apology, forgiveness.
- [ ] Retention settings and export/delete flow.

**Exit criteria:** a restart does not erase allowed memories; users can inspect and remove their data.

## Milestone 4 — Commands and external tools
- [ ] Configurable slash command registry.
- [ ] Per-command channel and role policies.
- [ ] `/ball8`.
- [ ] `/find` with source links.
- [ ] `/findgif`.
- [ ] `/findart`.
- [ ] Opt-in `/find34` with NSFW channel enforcement and source policy checks.

**Exit criteria:** commands work only in configured channels and return properly attributed results.

## Milestone 5 — Voice
- [ ] `/join` and `/leave`.
- [ ] Per-user audio stream handling.
- [ ] STT adapter and transcript identity mapping.
- [ ] TTS adapter.
- [ ] Mention speaker by Discord nickname where useful.
- [ ] Interruption / barge-in and cleanup.
- [ ] Strict natural-language join vs explicit move policy.

**Exit criteria:** the bot can converse in a voice channel and correctly associates transcripts with Discord user IDs in normal test conditions.

## Milestone 6 — Polish and release
- [ ] Import/export configuration (excluding secrets by default).
- [ ] Recovery and diagnostics page.
- [ ] Auto-update strategy and signed installer research.
- [ ] User documentation and troubleshooting.
- [ ] Windows CI and release artifacts.
- [ ] Security and privacy review.

## Not in the first release

- Server moderation or administrative actions.
- Arbitrary shell/PowerShell execution.
- Autonomous browsing or file access on the host computer.
- Multi-agent orchestration.
- Automatic movement between voice channels without explicit `/join`.
- Cloud AI as a required dependency.
