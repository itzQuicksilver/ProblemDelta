# Contributing

1. Fork/clone the repository and open its folder in VS Code.
2. Use Node.js 18+; no runtime packages are required. Run `npm test`.
3. Press F5 to start an Extension Development Host. Open a temporary test project with the appropriate language extensions.
4. Capture baseline; introduce a syntax error; check sidebar, editor, status, dashboard and navigation. Correct it; check the timeline. Restart the host to test persistence.
5. Exercise explanations, prompt copy, preview/cancel/apply/undo, stale-document rejection, checkpoint restore, Markdown/JSON export, focus and ignored diagnostics. Test dark/light themes, multi-root projects, no workspace and disabled language tools.
6. Test optional Git and terminal features separately with a supported shell, a trusted workspace and the relevant tools. Paste sample pytest/Jest output and compare against output baseline. Do not use private project logs.
7. Submit focused changes with tests and a clear description. Do not commit secrets, private diagnostics, VSIX files or node_modules.

The current automated suite tests core logic, parsers and mocked extension activation; a real VS Code host is still necessary for release acceptance.
