# ✨ ProblemDelta — complete features and usage reference

For first-time setup, see the [getting started guide](README.md#-start-here--how-to-use-problemdelta-in-five-minutes).

## ✨ Features and how to use them

### 🎯 1. Baseline and change tracking
**Use it:** Follow the Start Here guide. Capture once before a task; compare as you edit. Use Refresh Comparison if a provider has updated its results but the sidebar seems stale. Clear Baseline removes the active comparison only.

The active baseline survives restarts in workspace-local storage. ProblemDelta compares diagnostic identity (file, severity, source, code and message), ignoring line shifts and accounting for repeated messages. New means more instances of a diagnostic than at baseline; existing means a matching diagnostic was already reported; no longer reported means fewer instances are now reported. A renamed file, changed diagnostic wording or language-server restart can change the result. Only workspace errors and warnings are tracked; external files and hints/information are excluded.

### 🎨 2. Inline highlighting, severity and overview ruler
**Use it:** Capture a baseline, open a file with a newly reported issue, and look for the coloured line and Δ message. Hover over it to read the diagnostic. Warnings and errors have different colours.

New errors use an error colour; warnings use a warning colour. The editor highlights affected lines and shows a short inline message. Hover over a highlight to read the diagnostic. Coloured marks on the overview ruler (beside the scrollbar, near the minimap) let you locate new issues in long files. VS Code does not expose a separate custom minimap overlay API; this is an overview-ruler implementation. Turn **Highlight** or **Inline Message** off in Settings to avoid conflicts with Error Lens or other extensions. Existing squiggles from the language provider remain unchanged.

### 🧭 3. Navigate, focus and file health
Expand a file in the sidebar and click a diagnostic to jump to its location. Use **Next New Problem** (`Alt+Shift+F8`) and **Previous New Problem** (`Alt+Shift+F7`) to cycle through new diagnostics; keyboard shortcuts can be reassigned. **Toggle Focus Mode** switches between new-only sidebar and all comparison groups. **Show Existing** overrides focus for historical groups. Explorer file badges show the new count (up to 99), if Explorer decorations are enabled. Right-click an issue and choose **Ignore New Diagnostic** to hide matching diagnostic identities until **Reset Ignored Diagnostics** or a new baseline. Ignore is only a display filter, not a suppression of the language provider. The status bar shows the visible new error and warning counts.

### 💡 4. Beginner Mode and Developer Mode
**Example:** An undefined `username` may mean you used a name before declaring it, or spelled it differently. Beginner mode suggests checking the declaration and spelling. Developer mode includes the original diagnostic metadata so you can investigate it.

Right-click a new diagnostic → **Explain New Problem** (or run the command and choose an issue). Beginner Mode gives plain-language explanations and a practical suggestion; Developer Mode adds original provider, diagnostic code and column. **Switch Explanation Mode** changes the default. Explanations are offline templates, covering common indentation, missing names, imports, whitespace, punctuation, type errors, syntax and other common patterns. Unknown errors use a clearly identified generic explanation. No AI model or internet connection is involved.

### 🛠️ 5. Smart Fix — preview, apply, undo and verify
Right-click a new diagnostic → **Preview Smart Fix**. Choose a supported proposal, review the exact before/after line, and click **Apply correction** only if it is correct. Nothing is applied without confirmation. A narrow built-in Python rule handles unexpected leading indentation in isolated simple statements. Other small fixes (such as semicolons and spaces) depend on installed language-provider quick fixes: only single-line, single-text-edit proposals in the affected file are offered. Complex changes, command-based actions and uncertain built-in changes are not applied. Provider suggestions can still be wrong. A stale document or diagnostic cancels the operation. Use Ctrl+Z or **Undo Last Smart Fix** (only if no further document edit occurred). After the language tool refreshes, **Verify Last Fix** checks whether a matching diagnostic remains. Run your tests to confirm actual correctness. Workspace trust is required to apply fixes.

Example: if a Python file contains `print("Welcome")` followed by an accidentally indented `print("Hello")`, capture a clean baseline before introducing that indentation. When the checker reports unexpected indent, preview the proposed removal. If the surrounding structure is ambiguous, use the language tool's own fix or correct manually.

![Illustrated workflow for inline highlighting, plain-language explanation, preview and undo](media/previews/smart-fix.png)

*Illustrated feature workflow based on the supported Python example; actual dialogs and editor appearance depend on your VS Code theme.*

### 📊 6. Code health dashboard
**Use it:** Run ProblemDelta: Open Dashboard even if there are no errors. Use the cards to separate new errors/warnings from all current errors/warnings; the chart plots sampled totals, not necessarily new counts. The no-longer-reported card compares with the active baseline; a newly introduced error fixed after baseline may instead be visible in the timeline. File health lists the files with new visible issues.

Run **Open Dashboard**. The dashboard contains cards for new errors, new warnings, new indentation issues, no-longer-reported diagnostics and total current errors/warnings. It also contains a live history chart, diagnostic timeline, affected-file table, checkpoint count, dependency diagnostic count and experimental runtime/test results. The chart plots up to 30 recent samples; the timeline shows the latest 12 events, with up to 200 stored locally. Its colours follow your VS Code theme. Counts refer to editor reports, not a code quality score or full test result. Dashboard buttons operate real extension commands: capture, navigate, explain, fix, copy prompt, focus, switch mode, checkpoint, restore and export.

### 🕒 7. History, timeline and checkpoints
**Use it:** Open the dashboard, capture a baseline, introduce an issue and correct it. Compare the +/− entries in the timeline. To prepare for a refactor, run Save Checkpoint, name it (for example, “Before refactor”), make edits, and later restore that diagnostic snapshot if needed.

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


## ⌨️ Complete command and feature reference

Press `Ctrl+Shift+P` (`Cmd+Shift+P` on macOS), type `ProblemDelta:` and select a command. There are 25 public commands and one internal navigation command. Most can also be reached from the sidebar or dashboard. VS Code's native **Features** tab is generated from manifest contributions (commands, keybindings, settings, views); it is not a custom Markdown page. This guide is the full human-readable feature reference in the **Details** tab.

| Command (ProblemDelta: …) | How to use it / what happens |
| --- | --- |
| Capture Baseline | Save the current errors and warnings as the active baseline. Confirm an empty baseline or replacement when prompted. |
| Show Changes | Refresh and focus the Diagnostic Changes sidebar. |
| Copy Regression Report | Copy a readable Markdown comparison to the clipboard. |
| Refresh Comparison | Re-read the current VS Code diagnostics and refresh the comparison. |
| Clear Baseline | Remove the active baseline after confirmation; retained checkpoints and history remain. |
| Open Problem | Internal tree command; clicking a current diagnostic opens its file and line. Hidden from the palette. |
| Next New Problem | Jump forward through new visible diagnostics. Alt+Shift+F8. |
| Previous New Problem | Jump backward through new visible diagnostics. Alt+Shift+F7. |
| Open Dashboard | Open the dashboard editor tab, before or after baseline capture. |
| Explain New Problem | Choose a new issue for an offline explanation and correction suggestion. |
| Copy AI Fix Prompt | Choose an issue and copy an AI debugging prompt; code context is optional. |
| Preview Smart Fix | Select a new issue, review an eligible single-line correction, and confirm before applying. |
| Undo Last Smart Fix | Undo the last Smart Fix if the document has not subsequently changed. |
| Verify Last Fix | Recheck whether the diagnostic from the last Smart Fix is still reported. |
| Switch Explanation Mode | Choose Beginner or Developer explanations. |
| Toggle Focus Mode | Toggle between new-only and full comparison groups. |
| Save Checkpoint | Name and save the current diagnostics separately from the active baseline. |
| Restore Checkpoint | Choose a saved checkpoint as the active comparison baseline; does not roll back files. |
| Export Report | Choose Markdown or JSON and save the diagnostic report to a file. |
| Ignore New Diagnostic | Hide the selected matching new diagnostic identity until reset or baseline replacement. |
| Reset Ignored Diagnostics | Clear ignored diagnostic identities. |
| Checkpoint Before Git Change | Save the current diagnostics before a Git operation; does not run Git. |
| Analyze Terminal or Test Output | Analyze copied terminal/test output or active editor text using experimental pattern matching. |
| Set Terminal Output Baseline | Save last analyzed output for comparison during this extension session. |
| Clear Terminal Output | Clear runtime matches and output baseline in session memory. |
| Clear History and Checkpoints | Delete local timeline, saved checkpoints and ignored identities after confirmation; active baseline stays. |

### ⚙️ Settings — customise the experience

Open **File → Preferences → Settings** (or search Preferences: Open Settings (UI) in the Command Palette), then search `ProblemDelta`. Each setting is also contributed to VS Code's Features tab. All settings below retain their previous defaults.

| Setting | Default | What it controls |
| --- | --- | --- |
| `problemdelta.includeWarnings` | `true` | ⚠️ Include warnings in the comparison, new-issue highlights and counts. Error diagnostics are always compared. Baselines capture both errors and warnings regardless of this filter. |
| `problemdelta.showExisting` | `false` | 👀 Show existing and no-longer-reported diagnostic groups in the sidebar even when Focus Mode is on. Does not change the baseline. |
| `problemdelta.refreshDelay` | `400` | ⏱️ Wait this many milliseconds after diagnostic updates before refreshing the sidebar, highlights and dashboard. Increase it if a busy language server causes frequent updates (100–3000 ms). |
| `problemdelta.highlight` | `true` | 🎨 Highlight newly reported error and warning lines in the editor and add marks to the overview ruler near the minimap. Turn off if you prefer another highlighting extension. |
| `problemdelta.inlineMessage` | `true` | 💬 Add a short diagnostic message after newly affected code lines when highlighting is enabled. Turn off for a less crowded editor. |
| `problemdelta.fileIndicators` | `true` | 📁 Show counts of newly reported diagnostics on affected Explorer files, when Explorer decorations are enabled. The baseline remains unchanged. |
| `problemdelta.notifications` | `false` | 🔔 Show a notification when newly reported error-severity diagnostics appear relative to the baseline. Off by default to avoid interruptions. |
| `problemdelta.autoBaseline` | `false` | 🎯 If no baseline exists, capture the last observed diagnostics on the first workspace edit. Wait for language tools first; this is best-effort. Never replaces an existing baseline. |
| `problemdelta.gitCheckpoints` | `false` | 🔀 Save a best-effort checkpoint of last-observed diagnostics when Git HEAD changes. Requires workspace trust and built-in Git support. Use Checkpoint Before Git Change for a reliable manual snapshot. |
| `problemdelta.terminalMonitoring` | `false` | 🖥️ Experimental. Opt in to local pattern matching on newly executed integrated-terminal commands. Requires workspace trust, shell integration and a supporting VS Code version. Retains matched lines only in session memory. |
| `problemdelta.autoSessionCheckpoint` | `false` | 🔖 Save a named best-effort checkpoint of last-observed diagnostics on the first edit of each extension session when an active baseline exists. Does not replace the active baseline. |

## 🧯 Troubleshooting and first-use checklist

| Problem | What to check |
| --- | --- |
| Capture Baseline says open a project folder | Choose File → Open Folder and open the folder containing your code. A single opened file is not enough. |
| Zero errors, but no baseline | Click Capture Baseline and confirm **Capture empty baseline** after the language tools are ready. |
| VS Code shows errors but ProblemDelta shows zero new | The errors may have been in the baseline, ignored, filtered as warnings or outside the workspace. Turn off Focus Mode, reset ignored diagnostics or check the Problems panel. |
| An obvious error is not reported anywhere | Confirm the language extension is enabled and ready. ProblemDelta cannot invent diagnostics. Runtime errors may appear only in the terminal. |
| No dashboard or only old commands | Open Extensions, select the installed ProblemDelta by Quicksilver and check its version (this guide is for 0.3.2). Install the correct VSIX using Install from VSIX, ensure it is enabled in the current workspace/profile/remote extension host, then run Developer: Reload Window. Open the Command Palette and search ProblemDelta: Open Dashboard. If still missing, inspect Output → Log (Extension Host) or run Developer: Show Running Extensions and report the error on GitHub with VS Code version and installed extension version. |
| Smart Fix gives no suggestion | Not all diagnostics have safe eligible corrections. Read the explanation, correct it manually or try the language provider's own Quick Fix. |
| Dashboard says no longer reported, but my program still fails | A diagnostic can disappear when a provider stops checking. Run your program or tests to establish correctness. |
| Images not shown in Marketplace | The Marketplace needs HTTPS image links; GitHub must contain the preview images under media/previews on the main branch. |

