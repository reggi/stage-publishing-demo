# Staged publishing demo

This package tests OIDC staged publishing with an unreleased template-oss fork.

The [GitHub repository](https://github.com/reggi/stage-publishing-demo) and [npm package](https://www.npmjs.com/package/@dopler-effect-2019/staged-publishing-demo) exist. Version `0.1.0` was published manually to establish package ownership.

## Template configuration

The development dependency pins `reggi/template-oss` to a reviewed commit. Staged publishing is enabled in `package.json`. There is no `scripts/template-oss` directory: shared publishing behavior belongs in template-oss.

The pinned fork allows jobs owned by `reggi` and uses a released npm CLI. The fork is experimental. The end-to-end staged release has not yet been confirmed.

## Release order

After setup, the intended flow is: merge the release PR, stage the package in Actions, inspect and approve it with npm 2FA, verify it is public on npm, then create the GitHub release and tag.

The bootstrap publication is complete. A stage-only trusted publisher is configured for `reggi/stage-publishing-demo` and `release.yml`. Merging a release PR triggers a real stage upload, not public publication. Inspect the stage before you approve publication with npm 2FA.
