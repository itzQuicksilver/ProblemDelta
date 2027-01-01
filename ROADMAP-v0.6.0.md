<p align="center"><img src="https://raw.githubusercontent.com/itzQuicksilver/ProblemDelta/main/media/icon.png" width="112" alt="Original ProblemDelta logo"></p>

# 🔺 ProblemDelta v0.6.0 — The Intelligence Update

**Predict. Investigate. Solve. Verify.**

[![Current stable release: v0.5.0](https://img.shields.io/badge/stable-v0.5.0-259d90)](https://github.com/itzQuicksilver/ProblemDelta/releases/tag/v0.5.0) ![Upcoming: v0.6.0](https://img.shields.io/badge/upcoming-v0.6.0-6178ca) ![Roadmap: planned](https://img.shields.io/badge/status-planned-d8a348) ![Development: 0 of 7 phases](https://img.shields.io/badge/phases-0%2F7-627386)

[Install the stable version](https://marketplace.visualstudio.com/items?itemName=Quicksilver.problemdelta) · [Current documentation](README.md) · [Report a bug or share feedback](https://github.com/itzQuicksilver/ProblemDelta/issues) · [Releases](https://github.com/itzQuicksilver/ProblemDelta/releases)

> **Development status: planned — 0/7 phases completed.** v0.5.0 remains the current stable release. The following graphics are concept illustrations, not live screenshots or evidence of implemented v0.6.0 features. Numbers are development targets, subject to feasibility and verification. No release date has been announced.

![The Intelligence Update: solution-first debugging, target 15,000 error patterns and 17 languages](media/roadmap/v060-banner.png)

## 🧭 Explore the roadmap

[The vision](#-the-vision) · [Offline intelligence](#-1-comprehensive-offline-intelligence) · [Prediction](#-2-predict-before-execution) · [Smart Fix](#-3-smart-fix-20) · [Online research](#-4-optional-online-research) · [Runtime](#-5-runtime-intelligence-20) · [Performance](#-6-lazy-loading-and-performance) · [Languages](#-7-language-coverage) · [Safety](#-8-privacy-verification-and-recovery) · [Testing](#-9-quality-and-release-gates) · [Development phases](#-seven-phase-development-roadmap)

## 🎯 The vision

ProblemDelta began as a way to distinguish newly introduced diagnostics from existing ones. v0.5.0 adds local prediction, monitored execution, reviewable fixes, explanations, dashboards and recovery. The next step is to make **practical solutions** the centre of the experience.

Compilers and interpreters tell us what failed. ProblemDelta aims to investigate why it failed, identify suitable preventative or corrective changes and verify available evidence before the developer applies them. Rather than becoming a general-purpose AI coding agent, it will focus on independent, privacy-first debugging of code written by humans or AI.

| Current v0.5.0 | Planned v0.6.0 direction |
| --- | --- |
| Local rules and selected semantic checks | Deeper language-aware prediction and correction |
| Reviewable fixes for recognised patterns | Structural and multi-line correction candidates |
| User-initiated browser search | Integrated, optional public-source research |
| Supported shell capture and monitored runs | More reliable live capture and clearer capability status |
| Existing privacy and recovery protections | Stronger query filtering and correction verification |

## 🧠 1. Comprehensive offline intelligence

![Offline intelligence pipeline: recognise, predict, correct and verify](media/roadmap/v060-intelligence.png)

The engineering target is **15,000 distinct, locally detectable and fixable error patterns** across the existing 17 languages and technologies. Each counted pattern should have a reproducible trigger, a meaningful correction, documented applicability and tests. Generic explanations, duplicate rules and arbitrary permutations will not count as distinct verified capabilities.

The planned knowledge modules will cover syntax, compiler diagnostics, standard-library failures, runtime exceptions, scope, types, invalid operations, collection boundaries and other recurring errors. A rule family may handle many code variations through shared semantic logic. Coverage will be published by language and error family, not just as a headline total.

Some errors cannot be automatically repaired without understanding application intent or unavailable runtime state. For these, ProblemDelta should offer targeted guidance and clearly state why a safe fix cannot be generated. These cases will not count towards the locally fixable target unless a tested, applicable correction is available.

## 🔮 2. Predict before execution

![Three prediction outcomes: confirmed zero denominator, conditional runtime risk, and guarded code](media/roadmap/v060-prediction.png)

The planned predictive engine will expand value tracking, constant propagation, scope and symbol resolution, function-signature checks, type inference, control-flow analysis, null-reference analysis, collection bounds and selected asynchronous, resource and recursion risks.

| Evidence level | Intended response |
| --- | --- |
| Confirmed error | Identify the failing operation and applicable correction. |
| Probable error | Show evidence and the assumptions behind the warning. |
| Conditional risk | Explain the runtime condition that could trigger a failure. |
| Uncertain / unsupported | Avoid an unsupported prediction or automatic edit. |

Not every runtime failure is predictable. User input, file permissions, network state, external services and concurrent execution may only become known while a program runs. The aim is actionable, evidence-based predictions, not universal detection or excessive warnings.

## 💡 3. Smart Fix 2.0

![Proposed Smart Fix panel with a source-aware guard and an alternative exception handler](media/roadmap/v060-smart-fix.png)

The planned correction engine will investigate surrounding code, build suitable correction candidates, rank them by evidence, validate supported checks, and present reviewable changes. It will expand beyond token replacement to conditional structures, variable and import corrections, type and argument mismatches, boundary checks, input validation, null guards, exception handling and multi-line fixes.

### Animated concept: from a risk to a reviewed correction

![Animated concept: local analysis, possible division by zero, ranked corrections, review and approved edit](media/roadmap/v060-smart-fix-workflow.gif)

*Animated UI mockup using a synthetic example. The displayed checks are illustrative; no v0.6.0 engine has performed these operations.*

For a possible zero denominator, an appropriate suggestion could be a guard, input validation or a targeted exception handler. Changing the input value arbitrarily is not a safe repair. The developer chooses the intended behaviour.

The intended workflow is: detect → investigate → generate candidates → validate → preview → approve → apply with recovery protection where supported. A syntactically valid patch is not proof of correct application behaviour; relevant tests and user review remain essential.

## 🌐 4. Optional online research

![Online research architecture: local error, privacy filter, public sources and local matching; off by default](media/roadmap/v060-online-research.png)

The optional research mode will aim to retrieve relevant information directly from official documentation, supported public GitHub interfaces, Stack Overflow and other trusted programming sources. It will use ordinary permitted data-retrieval interfaces, not a mandatory AI API or a dedicated ProblemDelta server.

The proposed workflow prepares a minimal query, filters sensitive material, allows the developer to review and approve it, retrieves results, ranks relevant sources and adapts only supported correction patterns locally. Suitable results should include attribution and links. Arbitrary web snippets will not be automatically executed, applied or presented as validated patches.

**Online research is planned to be OFF by default.** No external request is necessary for the core offline debugging workflow. Third-party services may receive approved search terms and network metadata, and are subject to their own terms, rate limits, licences and availability. Local caching, throttling and offline fallback will be important. No universal access to external sites is promised.

## 🖥️ 5. Runtime Intelligence 2.0

![Runtime concept: a supported monitored terminal traceback mapped to a source file and suggested correction](media/roadmap/v060-runtime.png)

The planned runtime improvements include incremental output capture, multi-line traceback reconstruction, exception classification, source and line mapping, deduplication, clear shell-readiness status and a connection to contextual Smart Fix suggestions.

VS Code's supported terminal APIs and shell integration constrain ordinary live capture. Where shell integration is unavailable or an execution is unsupported, ProblemDelta will aim to explain the limitation and retain dedicated monitored execution and manual import alternatives. It will not bypass OS security or promise unrestricted access to every terminal, debugger, external process or output panel.

## ⚡ 6. Lazy loading and performance

![Lazy-loaded language engine pool with Python loaded and other modules available on demand](media/roadmap/v060-lazy-loading.png)

The proposed architecture loads the active language's intelligence and indexed rules only when needed. Planned work includes bounded caches, background workers where appropriate, incremental analysis, debouncing, eviction of inactive resources, cancellation of stale work and reduced duplicate diagnostics.

Package size will not be artificially restricted at the expense of useful intelligence. However, additional dependencies should be justified, and cold start, activation, RAM, CPU and large-project responsiveness will be measured. A larger package is not itself evidence of quality.

## 💻 7. Language coverage

The roadmap retains the **actual 17 target languages and technologies** documented in v0.5.0 (plus supported editor variants such as JSX/TSX and JSONC). Swift and Kotlin are not part of the current language target list.

| Language / technology | Planned focus |
| --- | --- |
| Python | Exceptions, syntax, imports, values, scope and types |
| JavaScript | Objects, promises, scope, arguments and runtime failures |
| TypeScript | Interfaces, types, generics and compiler diagnostics |
| Java | Exceptions, references, methods and collections |
| C | Pointers, bounds, memory risks and compilation |
| C++ | Types, templates, memory and lifetime risks |
| C# | Null references, types, async operations and exceptions |
| Rust | Ownership, borrowing, lifetimes and panic conditions |
| Go | Nil references, interfaces, concurrency and panics |
| HTML | Structure, invalid elements and attributes |
| CSS | Selectors, properties, values and stylesheet validation |
| PHP | Types, functions, arrays and runtime exceptions |
| Ruby | Methods, objects, exceptions and structure |
| Dart | Null safety, types and asynchronous execution |
| JSON | Syntax, duplicate keys and supported schema diagnostics |
| YAML | Indentation, structure and supported schema diagnostics |
| SQL | Query structure, dialect-aware diagnostics, types and constraints |

Depth will vary by language and available local tooling. Native compilers and language servers remain valuable, and some checks require a suitable local toolchain or schema. ProblemDelta complements rather than replaces those tools.

## 🔒 8. Privacy, verification and recovery

![Planned privacy and verification architecture: offline-first, user-controlled, validated locally](media/roadmap/v060-privacy-verification.png)

The established privacy-first direction will be preserved: no telemetry, no automatic source upload, no mandatory account, no mandatory AI model, no paid AI API requirement and no dedicated ProblemDelta backend. Core debugging should continue working offline. Existing protected-file exclusions and local recovery controls will be retained and regression-tested.

Online research remains opt-in, with query preview and filtering. No filter can guarantee removal of every secret; users should review any outgoing query. Retrieved content is untrusted and must never trigger automatic code execution or tool actions.

Corrections will aim to undergo syntax checks, diagnostic comparisons, supported type checks and relevant tests where available. Preview, explicit approval and recovery remain critical. Verification must disclose which checks actually ran and which were unavailable. No automatic correction should be claimed safe purely because it parses.

## 🧪 9. Quality and release gates

| Metric | Proposed target (not achieved) |
| --- | --- |
| Distinct locally detectable and fixable patterns | 15,000 across the existing target languages |
| Meaningful regression test cases | 30,000+ |
| Detection accuracy on representative benchmarks | At least 95% |
| High-confidence correction success on independent benchmarks | At least 95% |
| False-positive rate on representative valid-code cases | Below 2% |
| Runtime capture in supported monitored environments | At least 99% |
| Critical release-blocking defects | Zero outstanding |
| Cross-platform validation | Windows, macOS and Linux, with limitations disclosed |

The coverage and accuracy figures are proposed acceptance targets, not claims about current performance. Benchmarks should include independent positive and negative samples, detection recall, fix applicability, semantic regressions, unsupported cases, toolchain availability and actual runtime results. Report denominators, per-language results and skipped tests. Do not inflate counts with duplicate test data or claim parity with competing tools without comparative evidence.

Performance, privacy and regressions in existing features are release gates. Independent desktop testing is necessary in addition to automated checks. The stable release will only be considered after the planned phases have been reviewed and the remaining limitations are disclosed.

## 📍 Seven-phase development roadmap

![Seven sequential planned development phases, currently zero completed](media/roadmap/v060-roadmap.png)

**Progress: 0/7 phases completed — planned.**

- [ ] **Phase 1 — Core Architecture & Lazy Loading:** audit v0.5.0, isolate language modules, establish resource limits and regression baseline.
- [ ] **Phase 2 — Comprehensive Offline Intelligence:** develop evidence-based error families, predictions and tested correction patterns; measure coverage by language.
- [ ] **Phase 3 — Smart Fix 2.0:** structural changes, alternative fixes, evidence-based ranking, validation and recovery integration.
- [ ] **Phase 4 — Online Research Intelligence:** supported public sources, query review, local matching, citations, caching and offline fallback.
- [ ] **Phase 5 — Runtime Intelligence 2.0:** improve supported live capture, traceback parsing, mapping and runtime corrections.
- [ ] **Phase 6 — Testing & Optimization:** benchmark accuracy and performance, test privacy and recovery, verify supported platforms and resolve release-blocking issues.
- [ ] **Phase 7 — Final Release Preparation:** final integration checks, complete source, VSIX, changelog, documentation, actual UI previews and publication readiness.

Each phase is planned to build on the preceding phase, with private development builds and testing before moving forward. This checklist and subsequent GitHub updates will record verified milestones rather than estimated or fabricated progress.

## 🔄 Existing features and identity

The update is intended to preserve diagnostic baselines, new/existing problem tracking, history, project dashboards, multi-project summaries, recovery, configurable features, privacy exclusions and the original logo, publisher and extension ID. Any necessary changes or compatibility limitations will be documented. Older releases remain available.

## 📅 Release policy and feedback

**Current stable:** [v0.5.0 — The Refinement Update](https://github.com/itzQuicksilver/ProblemDelta/releases/tag/v0.5.0)  
**Upcoming:** v0.6.0 — The Intelligence Update  
**Status:** Planned; no fixed release date.

Feature requests, minimal reproducible errors and constructive feedback are welcome in [GitHub Issues](https://github.com/itzQuicksilver/ProblemDelta/issues). Please remove private source, credentials, personal information and confidential paths before sharing. Community reporting is voluntary; no automatic telemetry is planned.

---

<p align="center"><strong>🔺 ProblemDelta — Predict. Investigate. Solve. Verify.</strong><br>Free · Open Source · Privacy-first · No mandatory AI<br>Built by Quicksilver.</p>
