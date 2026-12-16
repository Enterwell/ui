# Publishing npm packages

## GitHub setup

1. In [Settings → Actions → General](https://github.com/Enterwell/ui/settings/actions),
   under **Workflow permissions**, enable **Allow GitHub Actions to create and
   approve pull requests**. The workflow only creates and updates PRs. If the
   setting is locked, check the organization's Actions policy.
2. Keep the existing `NPM_TOKEN` Actions secret for publishing to npm. GitHub
   supplies `GITHUB_TOKEN` for opening PRs, tagging commits and creating releases.
3. Once the new workflows are on `main`, require pull requests on `main` as usual.
   CI needs no exception to branch protection. Keep force pushes to `main` disabled.

## Release process

- Merging package changes into `main` opens or updates a single PR from
  `release/npm` to `main`. Each package with files in its `changes` directory
  gets a version bump and changelog entry. Reserve this branch for automation.
- Review the versions, release notes and removed change files. If GitHub prompts
  for approval to run checks, select **Approve workflows to run**.
- Merge the PR on GitHub to publish. The workflow builds the merged commit and
  publishes only packages whose versions changed. It creates GitHub releases and
  updates the corresponding version, major and minor tags.
- Closing the PR without merging publishes nothing. A manual run of **Publish npm
  packages** on `main` only prepares a PR.

If publication fails, check npm and the GitHub tags before retrying failed jobs.
If npm already has that version, finish the missing tags or release from the
merged commit. npm versions cannot be published twice.
