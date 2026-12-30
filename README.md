# Release Ready

A small go / no-go checklist, and a full release pipeline to ship it with.

    pull request -> tests -> merge -> build -> YOUR APPROVAL -> production -> live check

You need a personal GitHub account and Git on your computer. Node is optional
(only for running it locally). Replace YOUR-NAME with your GitHub username.

## 1. Create the repo

On GitHub, create a new repository named `release-ready`. Make it **Public** and
tick **Add a README**. Public matters: on a free account, Pages and required
reviewers both depend on it.

## 2. Turn on hosting and the approval gate

Do this before adding any code, so that your first release is gated.

1. **Settings > Pages**: set **Source** to **GitHub Actions**.
2. **Settings > Environments**: open `github-pages`, or create it with exactly
   that name.
3. Tick **Required reviewers**, add yourself, and leave **Prevent self-review**
   off. Save.

## 3. Open your first pull request

    git clone https://github.com/YOUR-NAME/release-ready.git
    cd release-ready
    git switch -c first-release

Copy everything from the unzipped folder into this one, replacing the README.
Include `.github` and `.gitignore`, which your computer may hide
(Mac: Cmd+Shift+. / Windows: View > Show > Hidden items). Then:

    git add .
    git status        # .github/workflows/release.yml must be listed
    git commit -m "Add Release Ready v1.0.0"
    git push -u origin first-release

Open the pull request from the link that Git prints. Wait for **Test and build**
to pass.

## 4. Release

1. Merge the pull request.
2. In **Actions**, open the new run. It stops at **Deploy to production**.
3. Choose **Review deployments**, tick `github-pages`, then **Approve and deploy**.
4. When the run is green, open https://YOUR-NAME.github.io/release-ready/

The footer shows the version and commit that are live. You have shipped to prod.

## 5. Protect main

In **Settings > Rules > Rulesets**, add a branch ruleset for the default branch.
Set it to Active, require a pull request (0 approvals, as you work alone), and
require the status check **Test and build**.

## 6. Ship v1.1, then roll it back

1. On a new branch, change a label in `src/readiness.js` and set the version in
   `package.json` to `1.1.0`. Release it as in steps 3 and 4.
2. Pretend v1.1 is broken. In the repo's commit list, copy the full ID of the
   commit that released v1.0.0.
3. **Actions > Release > Run workflow**: keep the branch on `main`, paste the ID
   as the commit to put live, run it, and approve.
4. Reload the site. The footer is back to v1.0.0.

The rollback changes what is live, not the code on `main`. The next merge will
ship v1.1 again unless you revert it there too.

## Run it locally (optional)

    npm test
    npm run build
    npx serve dist

## What this leaves out

There is no staging site, login, database or uptime alert. Checklist ticks are
saved only in each visitor's own browser.
