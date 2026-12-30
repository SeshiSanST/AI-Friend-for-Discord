# Architecture

## 1. Overview

The application is a Windows desktop shell with a long-running local runtime. The desktop UI manages configuration and lifecycle; the runtime owns Discord Gateway connections, AI requests, memory and voice sessions.

### Planned stack

- Electron main process: app lifecycle, secure settings, child-process lifecycle and IPC.
- Renderer: React + TypeScript. No Node integration.
- Preload: small, typed and allowlisted IPC bridge.
- Runtime: Node.js + TypeScript.
- Discord: discord.js; voice: @discordjs/voice.
- AI provider: Ollama adapter first; later OpenAI-compatible providers.
- Database: SQLite.
- Schema validation: Zod.
- Packaging: electron-builder / Windows NSIS installer.

## 2. Process boundaries

```
Electron Main
  ├─ BrowserWindow (React renderer)
  │    └─ Preload bridge (allowlisted IPC only)
  ├─ Secure settings vault
  └─ Runtime supervisor
       └─ Bot Runtime
            ├─ Discord Gateway client
            ├─ Message router
            ├─ Persona + prompt builder
            ├─ AI provider router
            ├─ Memory and relationship services
            ├─ Command registry + permission policy
            ├─ Search / GIF / art providers
            └─ Voice session manager
                 ├─ Per-user Discord audio streams
                 ├─ STT adapters
                 └─ TTS adapters
```

The runtime should be restartable without losing persisted state. The UI can reconnect to it after a renderer refresh. IPC messages should be versioned and validated.

## 3. Proposed source layout

```
src/
  main/                 Electron main process
  preload/              typed, restricted IPC API
  renderer/             React UI
  runtime/
    app/                runtime startup and shutdown
    discord/            Gateway, message routing, channel policy
    ai/                 provider interface, Ollama adapter, prompts
    persona/            persona schema and prompt assembly
    memory/             SQLite repositories, summaries, relationships
    commands/            slash-command registry and command policy
    tools/              web, GIF, image and 18+ provider adapters
    voice/              session manager, STT and TTS interfaces
    config/             schema, defaults, migration
    logging/             redaction and structured events
  shared/               types shared across IPC boundaries
tests/
docs/
```

## 4. Message pipeline

1. Receive a Discord message.
2. Ignore bots/webhooks and messages that violate channel policy.
3. Determine whether the character was addressed: mention, reply-to-bot, alias prefix, DM setting, or always-on channel.
4. Resolve guild/user profile and recent conversation context.
5. Retrieve relevant memories only when memory is enabled.
6. Build a prompt from persona, channel context, user profile, relationship state and available tools.
7. Call the configured AI provider.
8. Validate requested tool calls against channel/role policy.
9. Execute approved tools and pass their results back to the model.
10. Send the final response and persist only the data allowed by retention settings.

The model must not be trusted to enforce access control. The runtime validates permissions before every tool execution.

## 5. Memory model

Initial SQLite entities:
- guilds and guild settings;
- channels and channel policies;
- users and per-guild profiles;
- conversations and messages;
- memories with source, confidence and timestamps;
- relationship events and current relationship state;
- command policies;
- audit events.

All guild-specific memory is scoped by both guild ID and user ID. Direct messages use a distinct scope. Schema migrations are versioned. User-facing deletion must remove or anonymize all relevant linked records.

## 6. Voice architecture

Discord voice reception is organized by source user ID. Each incoming audio stream is decoded and sent to STT with its Discord identity attached. The transcript event carries the user ID through the same message/prompt pipeline used for text.

Do not use voice biometrics to identify server members. Do not retain raw audio by default. Voice sessions have explicit start/stop lifecycle and must be released when the bot leaves, the client disconnects, or the runtime shuts down.

Voice movement policy belongs in runtime code, not in the model prompt:
- natural-language join request: allowed only if not currently connected;
- if already connected: ignore natural-language request to move;
- explicit `/join`: may connect/reconnect to caller's voice channel;
- explicit `/leave`: disconnect.

## 7. Providers

Interfaces should isolate vendor-specific logic:

- `ChatModelProvider`: chat completion, streaming, tool calls.
- `EmbeddingProvider`: optional semantic memory retrieval.
- `SearchProvider`: web search and source metadata.
- `GifProvider`: GIF search.
- `ArtProvider`: image search.
- `AdultArtProvider`: separate opt-in provider, gated before network access.
- `SpeechToTextProvider`: audio-to-text.
- `TextToSpeechProvider`: text-to-audio.

Ollama is first for chat inference. External services are optional and their keys are stored in the secure settings vault.

## 8. Desktop security

- Electron `contextIsolation: true`, `nodeIntegration: false`, sandbox enabled.
- Preload exposes named operations, never generic IPC or filesystem access.
- Validate and size-limit all IPC payloads.
- Keep Discord tokens and API keys out of renderer state and logs.
- Use Electron safeStorage for secrets at rest; if the OS vault is unavailable, do not silently store plaintext.
- Bind any local control server to loopback only; do not expose it to LAN by default.
- External links open in the system browser with protocol validation.

## 9. Failure handling

- Discord, Ollama, STT, TTS and search adapters report typed errors.
- Runtime state is observable by the desktop UI: stopped, starting, online, degraded, stopping, failed.
- Retry transient network errors with bounded backoff.
- Avoid retrying non-idempotent actions without confirmation.
- Do not claim a tool action succeeded until its adapter confirms success.
- A runtime crash must not corrupt SQLite; use transactions and graceful shutdown.

## 10. Testing strategy

- Unit tests for mention/alias routing, channel allowlists, command policy and voice movement rules.
- Integration tests for SQLite migrations and relationship lifecycle.
- Mock Discord, Ollama, search, STT and TTS adapters.
- Manual test plan for Discord Developer Portal configuration and real voice channels.
- Windows CI for typecheck, unit tests and installer build.
