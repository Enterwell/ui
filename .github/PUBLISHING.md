# Publishing with protected `main`

The [npm workflow](workflows/npm-publish.yml) publishes each package, then pushes
its version and changelog commit to `main`. For manual runs, select `main`.

Before enabling protection, have a repository administrator configure the release account.

1. Give a dedicated release account write access to this repository. Create a
   fine-grained personal access token for that account limited to this repository
   with **Contents** set to **Read and write**.
2. Save the token as the Actions secret `GH_TOKEN`. Keep `NPM_TOKEN` for npm.
3. In the [branch protection rule](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/managing-a-branch-protection-rule)
   for `main`, add the account to **Allow specified actors to bypass required pull requests**.
   If pushes are restricted, allow the account to push as well. Check that other
   rules, including required checks, allow the automated commit. Leave force pushes disabled.

When `main` is protected, a missing `GH_TOKEN` stops the job before npm publication.
The check cannot verify that the account is exempt from every rule. If the push
fails after publication, check the published npm version before retrying.

On an unprotected `main`, the workflow falls back to `GITHUB_TOKEN` when `GH_TOKEN`
is absent. Tags and GitHub releases always use `GITHUB_TOKEN`.
