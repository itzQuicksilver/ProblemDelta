# 🔺 ProblemDelta — Debugging Companion

**By Quicksilver** · **Detect. Highlight. Understand. Fix.**

Stop treating every error in your project as a new problem. ProblemDelta compares the problems VS Code currently reports with a saved snapshot, so you can concentrate on what changed after your own edits, a refactor, or AI-generated code. The extension runs locally, has no runtime package dependencies, and does not require an AI account or API key.

**Free • Local processing • Multi-language • No AI subscription**

## 👀 See ProblemDelta in action

![ProblemDelta dashboard preview showing diagnostic counts, history, timeline and file health](media/previews/dashboard.png)

*Dashboard rendered from the extension's dashboard layout with illustrative sample data. The preview is not a live VS Code session.*

| What you want to do | Feature to use |
| --- | --- |
| Find only the errors introduced by your latest edits | 🎯 Baseline + Focus Mode |
| Understand an unfamiliar error | 💡 Beginner Mode / Developer Mode |
| Review a small suggested correction | 🛠️ Smart Fix |
| Monitor improvements across coding sessions | 📊 Dashboard + History |
| Ask your preferred AI assistant for help | 🤖 AI Fix Prompt |
| Compare work across branch changes | 🔖 Checkpoints + Git support |

## 🚀 Quick start (no programming knowledge required)

1. Open VS Code and choose **File → Open Folder**. Select the folder that contains your code. A workspace folder is required.
2. Install the language support for your project (for Python, for example, Python/Pylance) and wait for its diagnostics to finish loading. Check **View → Problems** to see what VS Code currently knows.
3. Click the ProblemDelta icon on the Activity Bar (left side). Click **Capture Baseline**, or press `Ctrl+Shift+P` (macOS `Cmd+Shift+P`) and run **ProblemDelta: Capture Baseline**. If there are zero reported issues, confirm the empty baseline once you are sure the language tools are ready.
4. Make a change. For example, in Python, type `print("Hello"` without its closing parenthesis. After the language tool reports it, the new issue appears in the ProblemDelta sidebar and is highlighted in the editor.
5. Correct it with `print("Hello")`. The issue should disappear after the diagnostic provider refreshes. That means it is no longer reported, not necessarily that your whole program is correct.
6. Click **Open Dashboard** from the sidebar toolbar or use **ProblemDelta: Open Dashboard** from the Command Palette.

A baseline is a list of reported diagnostics, not a copy of your source code or a Git commit. You do not need to capture it after every edit. Keep it while working on a task. Capture a new baseline when starting another task; save a named checkpoint first if you want to return to the old comparison.

## ✨ Features and how to use them

### 🎯 1. Baseline and change tracking
The active baseline survives restarts in workspace-local storage. ProblemDelta compares diagnostic identity (file, severity, source, code and message), ignoring line shifts and accounting for repeated messages. New means more instances of a diagnostic than at baseline; existing means a matching diagnostic was already reported; no longer reported means fewer instances are now reported. A renamed file, changed diagnostic wording or language-server restart can change the result. Only workspace errors and warnings are tracked; external files and hints/information are excluded.

### 🎨 2. Inline highlighting, severity and overview ruler
New errors use an error colour; warnings use a warning colour. The editor highlights affected lines and shows a short inline message. Hover over a highlight to read the diagnostic. Coloured marks on the overview ruler (beside the scrollbar, near the minimap) let you locate new issues in long files. VS Code does not expose a separate custom minimap overlay API; this is an overview-ruler implementation. Turn **Highlight** or **Inline Message** off in Settings to avoid conflicts with Error Lens or other extensions. Existing squiggles from the language provider remain unchanged.

### 🧭 3. Navigate, focus and file health
Expand a file in the sidebar and click a diagnostic to jump to its location. Use **Next New Problem** (`Alt+Shift+F8`) and **Previous New Problem** (`Alt+Shift+F7`) to cycle through new diagnostics; keyboard shortcuts can be reassigned. **Toggle Focus Mode** switches between new-only sidebar and all comparison groups. **Show Existing** overrides focus for historical groups. Explorer file badges show the new count (up to 99), if Explorer decorations are enabled. Right-click an issue and choose **Ignore New Diagnostic** to hide matching diagnostic identities until **Reset Ignored Diagnostics** or a new baseline. Ignore is only a display filter, not a suppression of the language provider. The status bar shows the visible new error and warning counts.

### 💡 4. Beginner Mode and Developer Mode
Right-click a new diagnostic → **Explain New Problem** (or run the command and choose an issue). Beginner Mode gives plain-language explanations and a practical suggestion; Developer Mode adds original provider, diagnostic code and column. **Switch Explanation Mode** changes the default. Explanations are offline templates, covering common indentation, missing names, imports, whitespace, punctuation, type errors, syntax and other common patterns. Unknown errors use a clearly identified generic explanation. No AI model or internet connection is involved.

### 🛠️ 5. Smart Fix — preview, apply, undo and verify
Right-click a new diagnostic → **Preview Smart Fix**. Choose a supported proposal, review the exact before/after line, and click **Apply correction** only if it is correct. Nothing is applied without confirmation. A narrow built-in Python rule handles unexpected leading indentation in isolated simple statements. Other small fixes (such as semicolons and spaces) depend on installed language-provider quick fixes: only single-line, single-text-edit proposals in the affected file are offered. Complex changes, command-based actions and uncertain built-in changes are not applied. Provider suggestions can still be wrong. A stale document or diagnostic cancels the operation. Use Ctrl+Z or **Undo Last Smart Fix** (only if no further document edit occurred). After the language tool refreshes, **Verify Last Fix** checks whether a matching diagnostic remains. Run your tests to confirm actual correctness. Workspace trust is required to apply fixes.

Example: if a Python file contains `print("Welcome")` followed by an accidentally indented `print("Hello")`, capture a clean baseline before introducing that indentation. When the checker reports unexpected indent, preview the proposed removal. If the surrounding structure is ambiguous, use the language tool's own fix or correct manually.

![Illustrated workflow for inline highlighting, plain-language explanation, preview and undo](media/previews/smart-fix.png)

*Illustrated feature workflow based on the supported Python example; actual dialogs and editor appearance depend on your VS Code theme.*

### 📊 6. Code health dashboard
Run **Open Dashboard**. The dashboard contains cards for new errors, new warnings, new indentation issues, no-longer-reported diagnostics and total current errors/warnings. It also contains a live history chart, diagnostic timeline, affected-file table, checkpoint count, dependency diagnostic count and experimental runtime/test results. The chart plots up to 30 recent samples; the timeline shows the latest 12 events, with up to 200 stored locally. Its colours follow your VS Code theme. Counts refer to editor reports, not a code quality score or full test result. Dashboard buttons operate real extension commands: capture, navigate, explain, fix, copy prompt, focus, switch mode, checkpoint, restore and export.

### 🕒 7. History, timeline and checkpoints
Each observed diagnostic change records additions, disappearances, total errors/warnings, time and affected paths. The local timeline persists across sessions; it is sampled after a configurable refresh delay and does not record every keystroke. **Save Checkpoint** stores the current diagnostic snapshot with a name; **Restore Checkpoint** selects a previous snapshot as the comparison baseline, not a source-code rollback. Up to 10 checkpoints are retained. **Clear History and Checkpoints** deletes these records and ignored identities. **Clear Baseline** deletes the active baseline separately.

### 🔔 8. Automatic checkpoints and severe-error notifications
In Settings, search for ProblemDelta. Enable **Auto Baseline** to save the last observed diagnostics on the first workspace edit when there is no active baseline. Wait for your language tools first; this best-effort snapshot may not be complete. Automatic capture never silently replaces an existing baseline. Enable **Notifications** for a notification when newly reported errors appear relative to the baseline. Enable **Auto Session Checkpoint** to save a named snapshot of last-observed diagnostics on the first edit of each extension session if a baseline already exists. All three are off by default.

### 🤖 9. AI Fix Prompt — no paid AI API
Right-click an issue → **Copy AI Fix Prompt**. Choose diagnostic only or include up to three surrounding lines on either side. The generated prompt contains the language, file, line, original message, severity, provider and instructions to make the smallest safe change. Paste it manually into your preferred AI assistant after reviewing it for private data. ProblemDelta does not contact that assistant, and never includes code by default.

![AI Fix Prompt example with privacy options and usage steps](media/previews/ai-fix-prompt.png)

*Example generated from the local prompt engine; the actual prompt is copied to your clipboard.*

### 🔀 10. Git integration
Before switching branches, pulling or applying a change, run **Checkpoint Before Git Change**. Once the editor's language tools have refreshed, run **Restore Checkpoint** and select that snapshot to compare. Optionally enable **Git Checkpoints** to save last-observed diagnostics on HEAD changes reported by VS Code's built-in Git extension. This is best-effort: the Git event can arrive after diagnostics refresh, so manual pre-change checkpoints are the reliable way to compare. Git integration requires a trusted workspace and built-in Git support. No Git commands, commits or pushes are executed.

### 📄 11. Reports (Markdown and JSON)
Run **Export Report**, select Markdown or JSON, and choose where to save. JSON includes diagnostic groups and sampled history, omitting absolute diagnostic URIs; Markdown includes a readable summary (up to 1,000 new entries). **Copy Regression Report** copies Markdown instead. Relative paths and diagnostic messages can contain private information; review before sharing.

### 🖥️ 12. Terminal and stack trace analysis — experimental
Copy the output from a failed command, or open a text log in the editor. Run **Analyze Terminal or Test Output**, select clipboard or active editor, then open the dashboard. The local parser matches common runtime exceptions (Python/JavaScript-style errors), Rust/TypeScript build error patterns and dependency failures. It includes a nearby recognised Python or JavaScript stack frame when available. It does not reconstruct full stack traces or execute commands. Optional **Terminal Monitoring** reads the last 100,000 characters of newly executed integrated-terminal commands on VS Code versions with shell execution events and supported shell integration. It is off by default, needs workspace trust, and does not work with all shells or external terminals. Only matching lines are retained in session memory; clear them with **Clear Terminal Output**.

### 🧪 13. Test failure tracking — experimental
Paste output from pytest, Jest or TAP-compatible runners (or enable supported terminal monitoring). Pattern matching identifies common `FAILED`, `FAIL` and `not ok` lines. After analyzing a known output, choose **Set Terminal Output Baseline**, run tests again, and analyze the new output. The dashboard lists newly matched messages. This is a text comparison, not integration with the VS Code Testing API, and it cannot reliably infer test passes or identify every failure format. Output baselines are session-only.

### 📦 14. Dependency analysis — experimental
New diagnostic messages about unresolved imports and missing modules receive a dependency explanation and appear in the dashboard count. Terminal output matching also recognises common module-not-found and npm dependency-resolution errors. Check your interpreter, virtual environment or package manager. No packages are installed automatically, and dependency graphs, versions and vulnerability scans are not performed.

## ⌨️ Essential commands at a glance

Open the Command Palette with `Ctrl+Shift+P` (`Cmd+Shift+P` on macOS), type `ProblemDelta:`, and choose a command.

| Command | When to use it |
| --- | --- |
| Capture Baseline | Before editing or accepting AI-generated changes |
| Open Dashboard | To see counts, history, timeline and file health |
| Next New Problem / Previous New Problem | Jump between new issues (`Alt+Shift+F8` / `Alt+Shift+F7`) |
| Explain New Problem | Understand an unfamiliar diagnostic |
| Switch Explanation Mode | Choose Beginner or Developer mode |
| Preview Smart Fix | Review a supported correction before applying it |
| Verify Last Fix / Undo Last Smart Fix | Recheck the diagnostic or undo a correction |
| Copy AI Fix Prompt | Prepare a structured request for your preferred AI assistant |
| Save Checkpoint / Restore Checkpoint | Preserve and reuse diagnostic snapshots |
| Toggle Focus Mode | Focus on newly reported problems |
| Export Report / Copy Regression Report | Save or copy a comparison summary |
| Analyze Terminal or Test Output | Experimentally inspect supported output patterns |

## ⚙️ Settings and controls

Open Settings and search `ProblemDelta`. The default is a lightweight local view: highlighting, inline messages and file badges on; notifications, automatic baselines, Git checkpoints and terminal monitoring off. `includeWarnings` filters warnings from comparison (they are still captured); `showExisting` shows historical groups; `refreshDelay` controls debouncing (100–3000 ms). All commands appear under the ProblemDelta category in the Command Palette, and VS Code's **Features** tab lists contributions such as commands, keybindings and settings automatically. The **Details** tab is this README; **Changelog** contains release notes.

## 🔒 Privacy and limitations

No telemetry, paid API, network calls, account or runtime dependencies are added by ProblemDelta. Your language extensions may have separate policies. Diagnostic data, paths, checkpoints and history are saved in VS Code workspace storage (not synced by this extension). Terminal matches are session-memory only. Reports and prompts are explicitly copied/saved by you. Do not share sensitive diagnostics without reviewing them. Workspace-wide coverage depends on installed diagnostic providers. A missing diagnostic may reflect a stopped language server rather than a fix. Large baseline snapshots are capped at 30,000 issues; visible highlighting is capped at 1,000 per severity/editor, history at 200 events, checkpoints at 10. This is a debugging companion, not a replacement for a debugger, compiler, test runner or AI assistant.

## 📥 Installation and development

Install the VSIX via **Extensions → … → Install from VSIX**. For source development, use Node.js 18+ and VS Code 1.85+ (newer versions required for optional terminal integration). Run `npm test`. Open the source folder and press F5 to launch the Extension Development Host. Run `npm run package` with internet access to build using Microsoft's packaging tool. See CONTRIBUTING and PUBLISHING in the source repository for testing and release instructions.

## ❓ Frequently asked questions

**Does ProblemDelta find errors on its own?** No. It compares diagnostics reported by your installed language tools. Install the relevant language support and wait for analysis to finish before capturing a baseline.

**Can I use it without an AI account?** Yes. Explanations, comparison, history and prompt generation are local. You only need an external AI assistant if you choose to paste a generated prompt there.

**Why do I see zero new errors when Problems still shows errors?** The currently reported problems may have existed when you captured the baseline. Switch off Focus Mode to view comparison groups.

**Can it restore my old source code?** No. A checkpoint stores diagnostic reports, not source files. Use Git or editor history for code recovery.

**Is every error automatically fixable?** No. Smart Fix offers only supported small edits and always requests confirmation. Terminal, test and dependency analysis are experimental.

MIT license. Built by Quicksilver.
