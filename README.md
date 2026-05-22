# DevSecOps Starter Lab

This is the entry-level version of PipelineGuard.

Instead of building a security tool, you secure a tiny JavaScript service using
tools that already exist. That is the more realistic beginner skill: most
DevSecOps work is knowing where to place the right guardrail, how to read the
result, and how to fix what it reports.

## The Small Problem

Before a pull request merges, answer four questions automatically:

1. Does the app still work?
2. Did we add a dependency with a known serious vulnerability?
3. Did we accidentally commit a secret?
4. Did we write an unsafe GitHub Actions workflow?

The lab answers those with existing tools:

| Question | Tool | What you learn |
| --- | --- | --- |
| App works? | `npm test` | CI as a quality gate |
| Vulnerable dependency? | `npm audit` + Dependabot | Software composition analysis |
| Secret committed? | Gitleaks | Secret scanning and rotation thinking |
| Unsafe workflow? | actionlint + zizmor | CI/CD pipeline security |

## Try It Locally

From this folder:

```sh
npm ci
npm test
npm audit --audit-level=high
```

Then start the service:

```sh
npm start
```

Open:

```text
http://localhost:3000/?name=Sahil
```

## What CI Adds

The workflow in `.github/workflows/devsecops-starter.yml` runs the same idea in
GitHub Actions:

- tests the app
- runs `npm audit`
- scans for committed secrets with Gitleaks
- checks workflow syntax with actionlint
- checks workflow security with zizmor

That is DevSecOps in miniature: security checks run where code changes happen,
and developers get feedback before merge.

Note: Gitleaks Action does not require a license for personal GitHub accounts.
For organization-owned repositories, add a `GITLEAKS_LICENSE` repository secret.

## Learning Exercises

1. Run `npm test`, then intentionally break `buildGreeting` in `server.js`.
   Re-run the test and explain why CI would stop the change.
2. Add a new npm dependency, then run `npm audit --audit-level=high`.
   Do not memorize the output; practice finding package name, severity, and fix.
3. Create a local `.env` file with a pretend local value. Confirm `.gitignore`
   keeps it out of commits.
4. Open `.github/workflows/devsecops-starter.yml` and find every `permissions`
   block. Explain why each job gets only what it needs.
5. Read one zizmor finding, if any appears, and trace it back to the workflow
   line that caused it.

## What To Learn Before Adding More

Do not add five more scanners yet. First be able to explain these words in your
own language:

- CI
- dependency vulnerability
- secret
- least privilege
- GitHub Actions workflow
- false positive
- remediation

Once those feel comfortable, the natural next step is adding a SAST tool such as
CodeQL or Semgrep.

## References

- [GitHub Dependabot version updates](https://docs.github.com/code-security/dependabot/dependabot-version-updates/configuring-dependabot-version-updates)
- [Gitleaks Action](https://github.com/gitleaks/gitleaks-action)
- [actionlint](https://github.com/rhysd/actionlint)
- [zizmor](https://docs.zizmor.sh/)
- [actions/setup-node](https://github.com/actions/setup-node)
