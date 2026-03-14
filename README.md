# React Subcription form


## Conventional commit
CETE-1234 feat: allow provided config object to extend other configs

- feat: introduces a new feature to the codebase. 
- fix: Patches a bug in the codebase.
- perf: Improves performance of the code without changing functionality.
- refactor: Code changes that neither fix a bug nor add a feature.
- style: Code style changes that do not affect logic code.
- test: experiment some feature, feature flag ...
- build: Changes that affect the build system, dependencies, or external tooling:
- chore: relative to server configs, deployments, scripts
- docs: Changes to documentation only.
- merge: A merge commit generated when branches are merged.

## Branch
- main or master: stable branch. For Production
- develop or dev: unstable branch, used for development, can be reset anytime with an announcement
unstable branch, used for development, can be reset anytime with an announcement
- staging or uat: for QC test

## Gitflow workflow
1. create a new branch from target branch (main)
```bash
# create new branch
$ git checkout main
$ git pull
$ git checkout -b subform-1234-shipping-form
```

2. push code on my branch
```bash
$ git add .
$ git commit -m "message"
$ git push
```

3. create Pull Request (PR) or Merge Request (MR)

```bash
1. Go to github repository
2. click "New pull request"
3. Choose target branch and your branch
4. Click create pull request
```