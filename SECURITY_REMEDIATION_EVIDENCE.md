# Security Remediation Evidence — 2026-12-14

## Scope and disposition
This PR records CI supply-chain and release-governance review items for this fork of `devcontainers/cli`. Branch base: `main` at `0d38c68a2132655de219062ec7859fbef94ff255`.

## Evidence-backed findings

### CO-01 — GitHub Actions are referenced by mutable version tags
- Evidence: [CI workflow](https://github.com/eibethsgm-oss/Co/blob/main/.github/workflows/dev-containers.yml) and [publishing workflow](https://github.com/eibethsgm-oss/Co/blob/main/.github/workflows/publish-dev-containers.yml).
- Examples observed include `actions/checkout@v6` and `actions/setup-node@v5`.
- Risk: tags can move; builds are less reproducible and action supply-chain changes are harder to audit.
- Required remediation: verify and pin every third-party action to a full 40-character commit SHA, retaining a human-readable version comment.

### CO-02 — Publishing workflow has elevated OIDC permission
- Evidence: publishing workflow declares `id-token: write`.
- This can be appropriate for npm trusted publishing, but it increases workflow authority.
- The npm trusted-publisher configuration, package ownership, and release environment protection were not independently verified in this audit.
- Required remediation: confirm OIDC is limited to the intended publishing job, use least privilege, protect release environments, and verify npm trusted-publisher settings.

### CO-03 — Default branch is not protected
- Evidence: GitHub branch metadata for `main` reports `protected: false`.
- Risk: direct pushes can bypass required review and checks.

### CO-04 — Recent workflow execution not established
- Repository Actions metadata did not return recent runs in the inspected window.
- This is an observability gap, not proof that workflows are broken or disabled.

## Verification state
Dependabot configuration was observed. This PR does not claim that all dependencies are current or that publishing credentials are correctly configured.

## Acceptance criteria
1. All external Actions are pinned to verified SHAs.
2. OIDC permissions are scoped to the publishing job only.
3. npm trusted publisher and environment restrictions are verified.
4. CI is run on a test PR and release workflow is tested without publishing.
5. `main` protection is verified.

## Safety
No package publish, credential change, or main-branch modification was performed.
