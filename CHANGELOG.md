# 📜 Changelog

All version entries below describe the source/package history; Marketplace publication dates are not asserted.

## v0.3.2 — Getting started and feature discovery

- Added a detailed setup guide, zero-error baseline example, nonzero baseline example, dashboard walkthrough and troubleshooting for missing commands.
- Added a dedicated supported-languages section, full command and settings reference, and more detailed feature instructions.
- Explicitly exposed all 25 public commands in the Command Palette; retained the internal Open Problem command for tree navigation. Added explicit command activation events.
- Added an Open Dashboard action to the successful baseline-capture notification. The dashboard toolbar command remains available before and after capturing a baseline.
- Added public GitHub repository, homepage and issue links; Marketplace documentation uses HTTPS image URLs for the repository's existing preview paths.
- No changes to diagnostic identity, fix rules, history storage or settings defaults. The earlier report of missing dashboard commands requires a real VS Code installation check; the exact cause has not been established.

## v0.3.1 — Visual documentation and release history

### ✨ Improved
- Added a dashboard image rendered from the actual dashboard layout using sample data.
- Added illustrated Smart Fix, inline highlighting, Beginner Mode and AI Fix Prompt workflows.
- Added a visual feature overview, emoji section headings, quick-start guidance, command reference and FAQs.
- Expanded settings descriptions in the VS Code Features panel without renaming commands or changing settings defaults.
- Expanded v0.2.0 and v0.1.0 history using the original release notes.

### 🔒 Unchanged
- Diagnostic engine, dashboard runtime, Smart Fix logic, commands, keybindings and data storage remain unchanged from v0.3.0.
- No new runtime dependencies, network requests or AI services.
- Experimental terminal, test and dependency analysis retains its existing limitations.

## v0.3.0 — Debugging companion

- Added new-only inline line highlights, severity colours, overview ruler markers, navigation shortcuts, focus mode and file badges.
- Added offline Beginner/Developer explanations, structured AI Fix Prompt with optional code context, and previewable Smart Fix for narrow Python indentation cases and small provider quick fixes; undo and diagnostic recheck included.
- Added a theme-aware dashboard with live counts, history chart, timeline, file health, checkpoints and optional error notifications.
- Added named checkpoints, optional first-edit baseline and best-effort Git HEAD checkpoints; manual pre-Git checkpoint command.
- Added JSON/Markdown export, ignored-diagnostic controls and local history deletion.
- Added experimental pasted/opt-in shell output analysis, test failure comparison and missing dependency recognition. These are pattern-based, not full runtime/test/dependency integrations.
- Redesigned branding and expanded beginner-friendly documentation. No runtime dependencies or AI API.
- Preserved publisher, extension ID and existing baseline storage key.

## v0.2.0 — Clearer onboarding and Marketplace overview

- Expanded the overview with a practical example, detailed feature explanations, a TypeScript walkthrough, commands, settings, privacy and limitations.
- Improved the display name, description, search keywords and sidebar welcome instructions.
- The diagnostic comparison engine and runtime behavior are unchanged from 0.1.0.

## v0.1.0 — Initial release

- Initial release: persistent diagnostic baseline, live comparison, sidebar navigation, status counts and Markdown report export.
