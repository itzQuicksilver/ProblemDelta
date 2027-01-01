# 📜 Changelog

All version entries below describe the source/package history; Marketplace publication dates are not asserted.

## v0.5.0 — The Refinement Update

- 🛠️ Bug fixes: improved saved-file prediction across supported languages, compiler/runtime capture, contextual explanations, Smart Fix and verification; strengthened cross-language regression coverage.
- 🎨 Improved UI: compact responsive sidebar, clearer dashboard, restored problem history and file-health overview, and organized settings. Original branding and privacy protections retained.

## v0.4.2 — First-time user experience & visual documentation

- Reworked GitHub README and Marketplace Details around practical use cases, installation, first baseline, navigation, explanations, Smart Fix, runtime, recovery and feature settings.
- Added current dashboard and sidebar overview/Smart Fix webview previews, runtime, history, recovery and settings captures with neutral demonstration data.
- Added an illustrated native VS Code Lightbulb / Quick Fix workflow using the actual registered action labels and an offline generated AI prompt excerpt.
- Preserved the original logo, Activity Bar icon, historical illustrations, publisher identity and all previous release entries.
- Kept the Safety & Privacy section prominent. No debugging, terminal, recovery or privacy logic changed; version labels and documentation were updated.

## v0.4.1 — Original branding restored

### 🎨 Branding & visual documentation

- Restored the exact original extension/Marketplace PNG icon and monochrome Activity Bar SVG from the official v0.3.2 VSIX supplied by the project owner, without redrawing or converting the artwork.
- Restored all three original preview images. They are historical v0.3.2 previews, not screenshots of the new dashboard.
- Preserved the original publisher, extension ID, display name, Activity Bar identity, licence, existing public commands and settings keys, and exact earlier changelog entries.
- Retained the v0.4.0 diagnostic engine, terminal monitoring, Smart Fix, privacy protections, quiet editing, recovery and redesigned theme-aware dashboard. This is a branding and packaging patch, not a rollback to v0.3.2.
- Updated README/Marketplace Details, feature reference, version labels, and packaging checks. Added regression checks for the original asset hashes.
- Restored the emoji-led feature walkthrough, inline original illustrations, language-provider table and beginner-friendly FAQs; added five current webview previews rendered from the actual v0.4.1 dashboard code with sample data. Historical illustrations remain clearly identified. No runtime code changed in this documentation refresh.

## v0.4.0 — Intelligent debugging and runtime awareness (local release candidate)
- Added 112 offline diagnostic explanation categories with cause-specific investigation steps, verification advice, and estimated impact. All provider-reported error/warning codes remain visible even when no specialized rule matches.
- Added save-time predictive checks, including a bundled TypeScript 5.8.3 JavaScript/TypeScript parser, Python spelling and block-header checks, JSON syntax/duplicate keys, selected YAML, HTML, CSS, SQL and literal arithmetic risks. These are bounded checks, not a whole-program verifier.
- Enabled automatic baselines and supported terminal shell-execution monitoring by default. Expanded stack-frame, compiler, test, dependency and nonzero-exit recognition.
- Added a theme-aware dashboard and sidebar with live counts, charts, open and archived project summaries, problem explorer, smart fixes, runtime, change history, recovery and centralized feature switches.
- Added quiet editing defaults: no added editor squiggles, whole-line background or automatic popups while typing. Saved results and manual preflight scans are available without blocking execution.
- Added existing-problem assistance, per-occurrence/category ignoring, scoped resets, recurrence counts, potential root-cause groups, correlation and search/filter controls.
- Added native Quick Fix actions, more local reviewable edit candidates, supported provider fixes, source diff previews and explicit confirmation. Added bounded source snapshots, save-change history, guarded undo and restoration.
- Added context-specific AI prompt composition with observed evidence, probable causes, investigation and verification instructions, optional nearby code, and reviewed browser search. No AI API or account.
- Made sensitive-file exclusions mandatory before source-text access, including `.env` variants, `.gitignore`, credential files and private keys. Added mandatory best-effort credential screening for recovery snapshots, filtering of previously stored protected snapshots, regression tests and a prominent Safety & Privacy section in the README/Marketplace Details.
- Raised VS Code minimum version to 1.93 for stable shell-execution integration; retained extension ID, legacy baseline migration, and prior public command IDs. Source assets were reconstructed from accessible public source rather than a byte-for-byte repository checkout. See RELEASE-REPORT.md for verification and remaining limitations.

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
