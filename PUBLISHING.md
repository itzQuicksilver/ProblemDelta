# Packaging and publishing

1. The original v0.3.2 VSIX supplied by the owner was used to restore all five original media files byte-for-byte and preserve the original licence and changelog. Compare implementation changes against the upstream source as needed.
2. Run `npm test`; execute the manual acceptance checklist in RELEASE-REPORT.md in a real VS Code extension host, including Windows PowerShell, macOS/Linux shells, workspace trust and upgrades.
3. Install official `@vscode/vsce` in a network-enabled development environment. Run `npx @vscode/vsce package --no-dependencies` to build and validate the Marketplace package. The supplied VSIX was assembled locally with the standard VSIX archive layout because vsce was unavailable; verify with a real VS Code installation.
4. Install the candidate VSIX in a separate profile using Extensions → … → Install from VSIX. Do not publish until acceptance tests pass.
5. Publisher remains Quicksilver, name problemdelta, version 0.4.2. Review CHANGELOG, README and licence notices. Publish only through the publisher's authenticated account; this package has not been uploaded to GitHub or the Marketplace.

## GitHub and Marketplace documentation

Commit the updated source together with README.md, FEATURES.md and CHANGELOG.md to the public repository. Keep all earlier changelog entries. The VSIX includes README.md as Marketplace Details and CHANGELOG.md as Marketplace Changelog; publishing the validated package through the authenticated publisher account updates these sections. Confirm that the live Details page displays the v0.4.2 highlights and Safety & Privacy section, and that the live Changelog retains older versions. The Features panel reflects package.json contributions.

### 🖼️ Preview images

Keep every file in `media/previews/` at its original repository-relative path. The README uses HTTPS raw GitHub URLs so embedded illustrations can appear in Marketplace Details as well as GitHub. Commit the source and preview PNGs to `main` before publishing the VSIX, then verify each image renders on the public Details page. The `v042-*.png` dashboard and sidebar captures are generated from the actual webview implementation in Chromium with neutral demo state. The native Lightbulb and AI prompt graphics are clearly identified illustrations. Older original assets remain unchanged and labelled historical. Verify current HTTPS image URLs after committing the files to `main` and before submitting the VSIX. Use the existing extension listing, not New Extension. Preserve existing GitHub release tags.
