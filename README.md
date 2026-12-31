# ProblemDelta

**Know what changed. Fix what matters.**

Your project may already have warnings. ProblemDelta shows which diagnostics are newly reported after an AI edit, refactor or any change, rather than making you hunt through every existing problem.

## Quick start

1. Open a folder in VS Code 1.85 or newer. Install and enable the language tools you normally use (e.g. built-in TypeScript or ESLint).
2. Wait until the Problems panel settles. Click the ProblemDelta status item or run **ProblemDelta: Capture Baseline** from the Command Palette.
3. Make your edits. The status bar updates as VS Code reports diagnostics. Click it to open the sidebar. New problems are grouped by file; select one to jump to the location.
4. Use **ProblemDelta: Copy Regression Report** to copy a Markdown report of new problems for your own review or to paste into an assistant or issue. Review sensitive messages before sharing.
5. Capture a new baseline when starting another task, or use **Clear Baseline**.

## What it does

- Tracks errors and warnings already reported by VS Code, with no additional scanner, Git requirement or language-specific code.
- Matches identical diagnostics by file, severity, source, code and message, not line number. Duplicate occurrences are counted individually; when duplicate counts differ, locations are matched heuristically.
- Shows new, no-longer-reported and (optionally) existing problems; the baseline persists per workspace across reloads.
- Runs locally. No telemetry, account, external AI service, network requests, commands in your shell or source code edits.
- Supports multi-root desktop workspaces; only file and VS Code remote workspace diagnostics are included. Remote operation has not been host-tested.

## Settings

| Setting | Default | Meaning |
| --- | --- | --- |
| `problemdelta.includeWarnings` | `true` | Include warnings in the comparison. The saved baseline always includes both errors and warnings. |
| `problemdelta.showExisting` | `false` | Display existing issues in the sidebar. |
| `problemdelta.refreshDelay` | `400` | Debounce time in milliseconds for diagnostic changes. |

## Limitations and privacy

This is not a linter, compiler, test runner or proof that a change is safe. It only compares the diagnostics that language providers have published. Some providers only report open files, or temporarily clear their results while checking. “No longer reported” does not necessarily mean fixed. Wait for checks to settle before capturing and comparing. Renamed files, changed messages or severity changes appear as a new and a no-longer-reported diagnostic. Identical issues that move or swap can be indistinguishable. There is one baseline per workspace, not per branch; replace it when switching tasks or branches. Up to 30,000 diagnostics can be captured; copied reports list the first 100 new diagnostics, with total counts.

The baseline stores diagnostic messages, file URI, relative path, position, severity, source and code in VS Code's local workspace state; these may be sensitive. Clear it using **ProblemDelta: Clear Baseline**. Reports include relative paths and diagnostic messages, not source snippets, but messages may contain source or secrets. No automatic redaction is promised. Nothing is transmitted by the extension. Copying requires your confirmation.

## Development

No runtime dependencies. Run `npm test` using Node.js 18+; open the source folder in VS Code and press F5 to launch an Extension Development Host. Run `npm run package` with network access to use the official VSCE packager. The supplied VSIX is manually assembled in standard VSIX layout; perform an actual extension host smoke test before public publication.

## License

MIT. The publisher identifier is a local placeholder; change it to your own registered Marketplace publisher before publishing.
