# Staged publishing demo

This package is a local scaffold for testing OIDC staged publishing with an unreleased template-oss fork.

The package uses `@dopler-effect-2019/staged-publishing-demo` as its intended npm name. The repository URL is the intended destination, not confirmation that the GitHub repository or npm package exists.

## Template configuration

The development dependency pins `reggi/template-oss` to a reviewed commit. Staged publishing is enabled in `package.json`. There is no `scripts/template-oss` directory: shared publishing behavior belongs in template-oss.

The pinned fork still needs shared defaults for the demo's repository owner, a compatible released npm CLI, and release package checks. Update the dependency SHA after those changes are available. This scaffold is not yet a working end-to-end release setup.

## Release order

After setup, the intended flow is: merge the release PR, stage the package in Actions, inspect and approve it with npm 2FA, verify it is public on npm, then create the GitHub release and tag.

The first package publication and stage-only trust setup are separate manual setup steps. Do not publish, stage, or dispatch a workflow until that setup is reviewed and explicitly authorized.
