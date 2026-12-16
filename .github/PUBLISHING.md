# Publishing npm packages

## GitHub setup

1. In [Settings → Actions → General](https://github.com/Enterwell/ui/settings/actions),
   under **Workflow permissions**, enable **Allow GitHub Actions to create and
   approve pull requests**. The workflow only creates and updates PRs. If the
   setting is locked, check the organization's Actions policy.
2. Require pull requests on `main` as usual. CI needs no exception to branch
   protection. GitHub supplies `GITHUB_TOKEN` for opening PRs, tagging commits
   and creating releases.

## npm setup

Wait until the release PR is ready to merge. Each new [trusted publisher](https://docs.npmjs.com/trusted-publishers/)
expires unless it completes its first successful publish within 48 hours.

In the npm settings for [react-hooks](https://www.npmjs.com/package/@enterwell/react-hooks/access),
[react-ui](https://www.npmjs.com/package/@enterwell/react-ui/access) and
[react-mui-hooks](https://www.npmjs.com/package/@enterwell/react-mui-hooks/access),
add **GitHub Actions** under **Trusted publishing**. Save the same configuration
on each package.

| Field | Value |
| --- | --- |
| Organization or user | `Enterwell` |
| Repository | `ui` |
| Workflow filename | `npm-publish.yml` |
| Environment name | Leave blank |
| Allowed actions | Enable direct publishing with `npm publish`. Leave `npm dist-tag` off. |

npm validates the calling workflow filename. Both the caller and the reusable
publish job grant `id-token: write` so npm can obtain short-lived credentials.
After all three packages publish successfully, remove the unused `NPM_TOKEN`
secret and revoke any old automation token that is still active.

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
