# Security Remediation Evidence — 2026-12-14

## Implemented in this PR
- Pinned external GitHub Actions in the CI and publish workflows to verified full commit SHAs:
  - `actions/checkout` v6: `d23441a48e516b6c34aea4fa41551a30e30af803`
  - `actions/setup-node` v5: `a0853c24544627f65ddf259abe73b1d18a591444`
  - `actions/upload-artifact` v7: `cf430e030ddbb5b0abf93d22962f4752f3646cd9`
  - Existing `dawidd6/action-download-artifact` was already pinned to a full SHA.
- Moved `id-token: write` from workflow-wide permissions to the publishing job only.
- Removed a duplicate top-level `actions: read` permission key introduced during editing.
- Added regression tests for immutable action refs, duplicate permission keys, and least-privilege OIDC scope.

## Regression evidence
- Local Node test run against the branch workflow files: 3 tests passed, 0 failed. GitHub Actions returned no workflow runs for this fork, so hosted CI remains unverified.
- GitHub Actions did not return a workflow run for this fork during verification; the workflow may be disabled or unavailable for this fork. The local test result is not a substitute for hosted CI.

## Residual risks / required maintainer action
- Verify npm trusted-publisher configuration and release-environment restrictions before publishing.
- Run the full CI and a non-publishing release dry run after enabling Actions for this fork.
- `main` branch protection remains a repository settings action.

## Safety
No package was published; no credentials were changed; no `main` changes, force-push, merge, or deployment performed.
