# Security Policy

[Italiano](SECURITY.md) · **English**

## Supported versions

Only the latest published version is supported (the `main` branch and the latest Release). Security fixes are not backported to earlier versions.

## How to report a vulnerability

**Do not open a public issue.** Use GitHub's private reporting:
[Security → Report a vulnerability](https://github.com/arturograntchiappini-bit/sintropia-hub/security/advisories/new).

If you can, include: the component (website, desktop app, installer, `install.ps1` script), steps to reproduce, expected impact and version.
We respond within a few days; confirmed fixes are published with a release note and, if needed, an advisory.

## Scope and threat model

Sintropia has no backend, accounts or database: the site is static and all data stay in the browser (`localStorage`) or in the user's
folder (desktop app). The surfaces to protect are therefore:

| Surface | Risk | Defense |
|---|---|---|
| Website | XSS, clickjacking, third-party content | No `innerHTML`; papers rendered with DOM nodes; KaTeX with `trust: false`; strict CSP (`default-src 'none'`, own resources only; `'wasm-unsafe-eval'` only for the WebAssembly engine, no `eval`), HSTS, COOP/CORP, `frame-ancestors 'none'` |
| Saved data and imported files | Tampered values that crash the browser or the app | Every parameter is validated and clamped to its declared limits; imported protocols have limited structure, size and number of elements |
| Exported files | Formula injection in spreadsheets (CSV injection), XSS in the HTML report | Neutralization of cells that begin like a formula; HTML report fully escaped with CSP `default-src 'none'`; sanitized file names |
| Installer and `install.ps1` | Tampered download, downgrade to HTTP, malicious archives | HTTPS only; SHA-256 verification; zip-slip check; digital signature verification when present; per-user installation without elevation |
| Desktop app | Execution of external processes, huge files, interrupted writes | No external processes; reads with a size cap; atomic writes; validated parameters |
| Supply chain | Vulnerable dependencies, tampered CI actions | `npm audit` and `cargo deny` in CI; Dependabot; GitHub actions pinned by SHA; minimal permissions; provenance attestation of release artifacts |

Out of scope: the security of the user's device, the confidentiality of exported data once saved to disk, and the psychometric validity
of the tests (covered in the papers).

## Verifying the integrity of downloads

Every Release publishes `SHA256SUMS.txt`. After downloading the installer:

```powershell
(Get-FileHash .\Sintropia-Setup-x64.msi -Algorithm SHA256).Hash.ToLower()
```

The value must match the corresponding line of `SHA256SUMS.txt`. The Release artifacts also carry a provenance attestation
(`gh attestation verify <file> --repo arturograntchiappini-bit/sintropia-hub`).

Details of the security review and the fixes: [docs/sicurezza.md](docs/sicurezza.md) (Italian).
