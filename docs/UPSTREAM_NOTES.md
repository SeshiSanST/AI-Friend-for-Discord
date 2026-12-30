# Upstream reference notes

## Amy-Smith

Reference repository: https://github.com/seed0001/Amy-Smith

The repository was reviewed for its public README, package manifest, directory structure and documented architecture. Useful concepts include:
- a single conversation pipeline shared by text and voice;
- persona + recent context + recalled memories in prompt construction;
- SQLite-backed user profiles, conversation history and relationship context;
- provider adapters for local LLM, speech-to-text and text-to-speech;
- a local dashboard for runtime configuration;
- explicit permission checks outside the language model.

## Important licensing note

At the time of review, the repository tree did not contain a LICENSE file. A public GitHub repository is not automatically licensed for copying, modification or redistribution.

Therefore this project will:
1. use public documentation and observed high-level design ideas as architectural references;
2. implement its own source code and project structure;
3. not copy Amy-Smith source files into this repository unless the upstream author provides a license or explicit permission that covers the intended use;
4. preserve attribution for any future upstream-derived component and comply with its actual license if one is later identified.

The target repository is owned by `SeshiSanST`. The current GitHub connection can read Amy-Smith but does not have permission to push to it. Development and publication will happen in `SeshiSanST/AI-Friend-for-Discord`.

## Our licensing status

This repository does not yet include a LICENSE file. The owner should choose a license before publishing a first distributable release. Until then, all rights are reserved by default.
