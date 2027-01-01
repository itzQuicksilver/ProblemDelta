# ✨ ProblemDelta v0.5.0 — Complete Feature Reference

Version 0.5.0 refines the existing debugging engine, runtime capture, Smart Fix and responsive UI while retaining original branding and all historical release entries.

The offline knowledge base contains 112 categories. See [RULE-CATALOG.md](RULE-CATALOG.md) for the full category list and verification guidance. Unknown provider diagnostics are still tracked and get general troubleshooting guidance.

## 📊 Explore the visual workflows

For illustrated, step-by-step instructions, see the [README](README.md). It contains the original ProblemDelta illustrations alongside the current dashboard, sidebar, Smart Fix, native Quick Fix illustration, Runtime, History, Recovery and Settings previews, with clear version labels.

## 🧠 Error intelligence and coverage

| Layer | Coverage |
|---|---|
| Native diagnostics | Any installed VS Code language provider, errors/warnings. No dependency on a fixed list of diagnostic codes. |
| Local recognition | 112 ordered categories for language, build, dependency, runtime, test, I/O, database and common environment failures. |
| Local prediction | Saved/open eligible files; bundled JS/TS syntax parser, strict JSON parser/duplicate keys, Python AST/symbol-table checks for unresolved names, standard-library members, syntax, common literal and argument failures (trusted workspace and local Python required), single-file JS/TS semantics using bundled standard declarations, portable contextual checks for all remaining target languages; isolated native compiler/lint checks when the JDK, Clang/GCC, gofmt, PHP or Ruby is installed; selected HTML/CSS/YAML/JSONC/SQL structural checks. |
| Terminal | Incremental supported shell execution streams, debug-adapter output, explicitly monitored local Python/JavaScript runs, bounded output matching, source frames and exit codes; manual fallback. |
| Smart Fix | Native interpreter/compiler spelling suggestions, contextual source edits and reviewed provider single-file quick fixes; no automatic code changes. |

## ⚙️ Settings — customise the experience

| Setting | Default | Purpose |
|---|---|---|
| `problemdelta.autoBaseline` | true | Capture an initial per-project diagnostic baseline automatically. |
| `problemdelta.terminalMonitoring` | true | Read supported integrated-terminal command output locally in trusted workspaces. |
| `problemdelta.predictiveAnalysis` | true | Run bounded local risk checks on saved files. |
| `problemdelta.expandedAnalysis` | true | Show category-specific offline explanations and investigation steps. |
| `problemdelta.severityClassification` | true | Show estimated impact and evidence type. |
| `problemdelta.smartFix` | true | Offer reviewable local and provider corrections. |
| `problemdelta.lightbulb` | true | Contribute native VS Code Quick Fix actions for relevant issues. |
| `problemdelta.showExisting` | true | Display baseline-existing issues and allow fixes. |
| `problemdelta.multiProject` | true | Retain bounded per-project statistics locally for the all-project dashboard. |
| `problemdelta.sidebarGraph` | true | Show problem distribution in the sidebar. |
| `problemdelta.changeTracking` | true | Record saved source changes and diagnostic impact locally. |
| `problemdelta.recoverySnapshots` | true | Store bounded local source snapshots for eligible files in trusted workspaces; sensitive files are always excluded. |
| `problemdelta.fixVerification` | true | Allow diagnostic rechecks after changes. |
| `problemdelta.aiPrompts` | true | Generate evidence-specific prompts locally; no AI API. |
| `problemdelta.onlineSearch` | true | Offer explicit browser search with reviewed, redacted diagnostic terms. |
| `problemdelta.rootCauseGrouping` | true | Group related issues by file and probable category. |
| `problemdelta.duplicateFiltering` | true | Correlate matching editor, prediction and runtime evidence. |
| `problemdelta.recurrenceTracking` | true | Count reappearing diagnostics and repeated runtime failures. |
| `problemdelta.healthCheck` | true | Display analysis and terminal readiness. |
| `problemdelta.fileIndicators` | true | Show neutral Explorer badges for saved-file issues. |
| `problemdelta.includeWarnings` | true | Include reported warnings in baseline comparison. |
| `problemdelta.quietEditing` | true | Freeze ProblemDelta results for dirty files until save or explicit scan; no typing-time alerts. |
| `problemdelta.highlight` | false | Optional subtle marks on saved affected lines. |
| `problemdelta.inlineMessage` | false | Optional inline messages when highlights are enabled. |
| `problemdelta.notifications` | false | Optional notifications only after completed failed terminal commands. |
| `problemdelta.gitCheckpoints` | true | Record diagnostic checkpoints when Git HEAD changes, when available. |
| `problemdelta.autoSessionCheckpoint` | true | Record a diagnostic checkpoint at the first edit of an existing baseline. |
| `problemdelta.performanceMode` | true | Use conservative file and history limits for large projects. |
| `problemdelta.searchFilters` | true | Show dashboard search and severity/source filters. |
| `problemdelta.privacyProtection` | deprecated | Compatibility-only setting; mandatory sensitive-file exclusions and recovery screening cannot be disabled. |
| `problemdelta.refreshDelay` | 600 | Diagnostic refresh debounce in milliseconds. |

## ⌨️ Command Palette reference

| Command palette title | ID |
|---|---|
| Capture / Reset Baseline | `problemdelta.capture` |
| Show Changes | `problemdelta.show` |
| Copy Regression Report | `problemdelta.copy` |
| Preflight Scan / Refresh | `problemdelta.refresh` |
| Clear Baseline | `problemdelta.clear` |
| Open Problem | `problemdelta.open` |
| Next New Problem | `problemdelta.next` |
| Previous New Problem | `problemdelta.previous` |
| Open Dashboard | `problemdelta.dashboard` |
| Explain Problem | `problemdelta.explain` |
| Copy Detailed AI Fix Prompt | `problemdelta.prompt` |
| Preview Smart Fix | `problemdelta.fix` |
| Undo Last Smart Fix | `problemdelta.undo` |
| Verify Last Fix | `problemdelta.verify` |
| Switch Explanation Mode | `problemdelta.mode` |
| Toggle Focus Mode | `problemdelta.focus` |
| Save Diagnostic Checkpoint | `problemdelta.checkpoint` |
| Restore Diagnostic Checkpoint | `problemdelta.restore` |
| Export Report | `problemdelta.export` |
| Ignore Problem | `problemdelta.ignore` |
| Ignore Problem Category | `problemdelta.ignoreType` |
| Unignore Problem | `problemdelta.unignoreOne` |
| Reset Ignored Diagnostics | `problemdelta.unignore` |
| Checkpoint Before Git Change | `problemdelta.git` |
| Run with ProblemDelta Monitoring | `problemdelta.monitoredRun` |
| Analyze Terminal or Test Output | `problemdelta.terminal` |
| Set Terminal Output Baseline | `problemdelta.terminalBaseline` |
| Clear Terminal Output | `problemdelta.terminalClear` |
| Clear History and Recovery | `problemdelta.clearHistory` |
| Reset Dashboard | `problemdelta.resetDashboard` |
| Reset Current Project | `problemdelta.resetProject` |
| Reset All Projects | `problemdelta.resetAll` |
| Review / Restore Source Snapshot | `problemdelta.recovery` |
| Create Source Recovery Point | `problemdelta.saveRecovery` |
| Search Error Online | `problemdelta.search` |

See README.md for workflows, privacy, retention and limitations.

## 🔒 Safety & Privacy

Recognized sensitive paths are excluded before source reads, including `.env` variants, `.gitignore`, credential files, private keys and common secret directories. Recognizable credential-bearing source revisions are excluded from recovery even if an old privacy setting is disabled. Recovery storage is local and unencrypted; no secret detector is exhaustive. `.gitignore` rules are not evaluated. See README.md for user-facing details and limitations.

## 🧪 Analyzer boundaries

Python checks parse source via a trusted local interpreter (Python 3.10+ recommended), with no project imports or source execution. JS/TS checks are single-file and do not resolve external imports or full project types. Java and eligible C/C++ files can use isolated compiler diagnostics, Go/PHP/Ruby can use their native syntax tools, and the remaining languages have expanded bounded contextual checks with normal language-provider diagnostics for deeper analysis; the 112-category knowledge base is guidance coverage, not 112 independent analyzers. Automatic shell capture depends on the stable VS Code shell-integration API. Managed local Python/JS runs provide direct output without clipboard when explicitly selected and confirmed. Standard terminal/TTY-specific behavior and Windows desktop integration still require real-host testing.
