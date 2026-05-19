# AGENTS.md — ai-runoob

> This file is intended for AI coding agents. It describes the current state of the project, its conventions, and how to work with it.

---

## Project Overview

**ai-runoob** is a project aimed at using AI to build full-level tutorials that cover both beginners and professionals.

The core pedagogical approach is:
- Write professional-level text as the base content.
- Add hyperlinks for technical terms so beginners can click through to learn prerequisite concepts.
- This dual-layer design serves both audiences simultaneously.

The project is currently in a very early planning/initialization stage. No source code, build system, or technology stack has been chosen yet.

### Repository Status
- Git branch: `main`
- No commits have been made yet.
- Only documentation stubs exist; `src/` is empty.

---

## Directory Structure

```
ai_runoob/
├── .git/                 # Freshly initialized Git repository
├── ai-readme/            # Documentation directory
│   ├── readme.md         # Brief project description
│   ├── features-desgin.md # Pedagogical design principles
│   └── tutorials.md      # Tutorial roadmap / tracker
├── src/                  # Source code directory (currently empty)
└── AGENTS.md             # This file
```

---

## Technology Stack

**Undetermined.**

No configuration files for any language or framework are present yet. Examples of files that do *not* exist:
- Python: `pyproject.toml`, `setup.py`, `requirements.txt`
- Node.js: `package.json`, `package-lock.json`
- Rust: `Cargo.toml`
- Java: `pom.xml`, `build.gradle`
- Go: `go.mod`
- General: `Makefile`, `Dockerfile`, `docker-compose.yml`

There are also no CI/CD configurations (e.g., `.github/workflows/`, `.gitlab-ci.yml`) and no testing framework setup.

### Hint from Documentation
The first planned tutorial topic is **Spring framework** (Java ecosystem), which may suggest a Java/Spring-based stack for the platform itself, but this is speculative.

---

## Code Organization

**Not yet established.**

The `src/` directory exists but is empty. No modules, entry points, or build scripts have been created.

---

## Build and Test Commands

**None available.**

Because no build system or testing framework has been set up, there are no build or test commands to run.

---

## Code Style Guidelines

**Not yet defined.**

Because no technology stack has been chosen, no code style guidelines (linters, formatters, etc.) are in place.

---

## Testing Instructions

**Not yet applicable.**

No test files or testing configuration exist.

---

## Security Considerations

**Not yet applicable.**

No runtime, deployment, or dependency surface exists yet to secure.

---

## Documentation Files

| File | Purpose |
|------|---------|
| `ai-readme/readme.md` | Brief project description and goal statement |
| `ai-readme/features-desgin.md` | Design principle: dual-level tutorials (professional base + linked terms for beginners) |
| `ai-readme/tutorials.md` | Tutorial roadmap; currently lists `Spring framework` with status `None` |

---

## Notes for Agents

- This is a **greenfield project**. Do not assume any existing framework, library, or build tool.
- When adding code or configuration, prefer minimal, standard tooling.
- If initializing a new technology stack, update this `AGENTS.md` file to reflect the new build commands, code style rules, and testing instructions.
- The project owner values simplicity and clarity based on the concise documentation style.
