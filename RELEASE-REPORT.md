# ProblemDelta v0.5.0 — verification and release report

## Scope

Refinement of v0.4.2, not a feature-count expansion. Original publisher `Quicksilver`, extension ID `Quicksilver.problemdelta`, MIT licence, graphical assets and historical changelog are retained. No external AI service, automatic source execution or automatic repository/Marketplace publication. The public changelog has two new entries: bug fixes and improved UI. Public documentation and demo fixtures use neutral examples, not the owner's private programs.

## Implemented changes

- Python saved-source analysis now uses the local interpreter's AST and symbol table in an isolated helper. It detects unresolved names in additional contexts, syntax and selected keyword errors, known module-member misspellings, selected use-before-assignment, argument and literal failures. It parses source passed via stdin without importing or executing the project. A usable local Python 3.10+ interpreter and trusted workspace are needed. The bundled standard-library member catalogue is version-dependent (generated using Python 3.13); unknown/dynamic/third-party members are not assumed to be invalid. JS/TS has bounded single-file semantic checks using bundled TypeScript 5.8.3 and its standard declarations. The cross-language refinement adds bounded contextual analysis for the remaining target languages, including known API/member and nearby-name spelling checks, structural checks and selected literal failures. Native isolated checks use JDK 11+, Clang/GCC, gofmt, PHP and Ruby when available; C# / Rust / Dart and markup/configuration/dialect checks are not full standalone semantic analyzers. Normal language-provider diagnostics remain available.
- Contextual explanations and reviewable exact-token Smart Fix candidates use the actual reported name/member, native interpreter/compiler suggestions and local source evidence. Edits are refused when the source has changed. Unknown intended values are not invented. Supported native Quick Fixes can offer named corrections. The 112-category knowledge catalogue remains a guidance layer, not 112 independent detectors.
- Supported VS Code shell execution streams are read from the start event, incrementally, rather than after completion. Split records and representative compiler outputs are handled. Debug-adapter output is also observed where available. A successful matching captured rerun clears that command's recorded failures. Terminal readiness distinguishes unavailable integration from no reported errors.
- Explicit **Run monitored** is a direct output-capture path for saved local Python/JavaScript files when the ordinary Run button cannot expose its stream. Requires confirmation and a local interpreter/Node respectively; basic line input and Ctrl+C are supported. It is not a universal terminal, task or debugger replacement. No clipboard is required for either supported capture path. Manual output analysis remains available as last resort.
- Dashboard/sidebar restore visual hierarchy, compact expandable issue groups, charts, timeline, file health and grouped settings. Long encoded paths are replaced by concise labels with details available on demand. Quiet editing defaults, original theme/branding and mandatory sensitive-file exclusions retained. Recognizable credentials are screened/redacted; no detector guarantees all secrets.

## Verification performed

| Check | Result |
|---|---|
| Node automated tests (`npm test`) | 167 passed, 0 failed, 0 skipped in this environment |
| Owner-reported regression patterns, exercised separately | Undefined argument detected; keyword typo detected with correction; invalid standard-library member detected with correction; native runtime hint converted into edit |
| Actual local Python subprocess | Captured failing execution and traceback without manual paste in managed runner test |
| Shell-stream integration | Mock VS Code start/end events and chunked error delivered before command completion; successful matching rerun clears failure |
| Native Quick Fix | Mock extension-host provider returned named correction; stale source rejected |
| UI browser layout | 39 viewport/tab checks passed at 180, 220, 260, 300, 400, 650 and 1100 px; no horizontal overflow or overlapping visible controls in tested states |
| UI messaging | Monitored-run and setting-change actions verified at seven widths |
| Privacy | Protected-path checks and quiet defaults included in regression tests |
| Branding and history | Original assets and historical changelog checked against prior package |
| Archive integrity | ZIP integrity and manifest checks performed during local assembly |

Node 22, Python 3.13 and the installed Linux JDK, Clang/Clang++, gofmt, PHP and Ruby were used for the 167-test cross-language run. Chromium UI checks were performed on the preceding v0.5.0 build; dashboard.js and graphical assets are byte-identical in this refinement. The browser tests run the actual dashboard/sidebar HTML with demonstration state and mocked VS Code messaging. They are not native desktop screenshots. The older native Lightbulb/prompt illustrations are explicitly labelled historical. The source contains the automated tests and local package assembly script. No actual Windows VS Code session, Microsoft extension host, or official vsce validation was available here. The VSIX was assembled locally and structurally checked; installation and publisher validation are outstanding. No live repository or listing has been changed.

## Important limitations and acceptance checks

VS Code's supported shell-execution API only exposes output for shell-integrated executions; it cannot read arbitrary terminal scrollback. Existing terminals or other runners may not expose output. Check the readiness indicator and use a new integrated terminal; if normal Run remains unsupported, use Run monitored for local Python/JS. Do not interpret an empty problems list as proof of error-free code. Prediction is best effort, not whole-program analysis. Dynamic language behaviour, dependencies, project-wide compilation, version-specific libraries and arbitrary runtime state may require normal language services or actual execution. Python static analysis never runs the user's source; the monitored run intentionally executes the selected saved program only after confirmation.

Before publishing, install the VSIX in Windows VS Code, reload, open trusted workspaces for the languages you use, and test saved-file predictions, ordinary Run/build capture (with shell integration), Run monitored fallback for Python/JS, native Quick Fix preview/application, corrected rerun, recovery and settings. Validate local tools are on PATH and provider diagnostics are ready for each language. Check normal editing remains quiet, private files remain excluded, and the sidebar works at narrow width. Use the official packager on the source and validate through the publisher dashboard before a stable public release. The version and identity must remain unchanged. Keep earlier release tags and publish only after real-host verification.

References: [VS Code API: TerminalShellExecution](https://code.visualstudio.com/api/references/vscode-api#TerminalShellExecution), [terminal shell integration](https://code.visualstudio.com/docs/terminal/shell-integration), [Python AST](https://docs.python.org/3/library/ast.html), [Python symbol tables](https://docs.python.org/3/library/symtable.html), [publishing extensions](https://code.visualstudio.com/api/working-with-extensions/publishing-extension).

## Cross-language refinement acceptance matrix

This report supersedes the earlier Python-focused v0.5.0 package. The release number, UI, identity, settings, original assets, private-example exclusions and earlier changelog entries remain unchanged. There are 71 additional tests, bringing the total to 167.

| Language / format | Local analysis in this build | Remaining limitation |
|---|---|---|
| Python | AST and symbol-table analysis, standard-member and literal/call rules | Local interpreter; dynamic behavior and project dependencies |
| JavaScript / TypeScript | Bundled parser and single-file semantic checks | No full project resolution |
| Java | Actual isolated JDK compiler parse/attribution; contextual names and API corrections | JDK 11+ on PATH; no project classpath, annotation processors or class generation |
| C / C++ | Actual isolated Clang/GCC syntax/type check; known API/nearby-name fixes | Standard-header-only allowlist; project includes/directives skip native check; no link step |
| C# | Contextual member, nearby-name, delimiter and literal checks | Full semantic analysis requires normal C# provider; no standalone C# compiler available here |
| Rust | Contextual member, nearby-name, delimiter and selected panic checks | Full ownership/borrow/type analysis requires rust-analyzer/compiler; rustc unavailable here |
| Go | Actual gofmt parser plus imported-package and nearby-name checks | No isolated full Go type checker; full semantic checks need Go provider |
| PHP | Actual PHP -n -l parser, function/nearby-name checks and selected literal risks | No full PHP program semantics |
| Ruby | Actual Ruby --disable-gems -c parser; selected inferred literal receiver methods and numeric conversion checks | No full Ruby program semantics |
| Dart | Contextual member, nearby-name, structural and selected literal checks | Full semantic analysis requires Dart provider; Dart SDK unavailable here |
| HTML | Selected tag/attribute/nesting checks, including duplicate attributes | Not a full HTML5 conformance validator |
| CSS | Selected property/value typo and delimiter checks | Not a complete CSS grammar/value validator |
| JSON / JSONC | Strict JSON and bundled JSONC parser/duplicate checks | No schema validation without provider |
| YAML | Selected block mapping duplicate and indentation checks | Not a full YAML grammar/schema checker |
| SQL | Selected statement/keyword/clause/delimiter checks | No database connection or dialect/schema validation |

New native subprocesses use bounded stdin and fixed arguments without shell interpolation; they run only for trusted workspaces, skip recognized sensitive paths/content, and do not intentionally load user project code or execute project build scripts. The JDK helper keeps the source in memory and uses an empty temporary classpath directory, removed on normal completion. Installed system tools are trusted dependencies. C/C++ preprocessor checks are conservatively gated. All standalone contextual guesses are advisory; rules cannot guarantee absence of false positives or detect arbitrary errors. Native diagnostics and local predictions can both be reported. Terminal parsing now also handles representative PHP/Ruby failures and Go/Dart frames; direct capture still depends on shell integration or the existing explicit Python/JS managed run. No additional runtime execution path for compiled languages is claimed. The exact same standalone semantic depth across all 17 languages has **not** been achieved: parser dependencies could not be downloaded in this environment, and the C#/Rust/Dart toolchains and real VS Code desktop host were unavailable.

## Final local test result

`npm test`: **167 passed, 0 failed, 0 skipped**. Tests include positive and negative neutral examples, exact source edits, stale edits, native subprocess syntax checks, runtime line mapping, protected-file gates, original branding and historical changelog. Test counts are cases, not an estimate of the number of possible errors covered. These results are not a substitute for Windows/VS Code installation, native terminal/Quick Fix, real multi-file project, or Marketplace validation. No live publishing performed. Maintain the option to issue urgent security or compatibility fixes even during a planned long release pause.
