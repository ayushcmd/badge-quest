# Security policy

## Scope

Report vulnerabilities in the Badge Quest tracker, educational game, or Cloudflare Worker source. The project consumes public GitHub data and uses unofficial public-page parsing in the optional Worker. GitHub account, platform or infrastructure vulnerabilities should be reported through the relevant provider's own security channel.

## Report privately

Use [GitHub private vulnerability reporting](https://github.com/ayushcmd/badge-quest/security) if enabled. Otherwise, use a private contact method published on the [maintainer's profile](https://github.com/ayushcmd), if available. Do not open a public issue containing exploit details, credentials or sensitive information.

Include the affected component and revision, reproducible steps using synthetic data or accounts you control, impact, and any suggested mitigation. Redact tokens, cookies, private repository information and personal data. Avoid accessing others' data, disrupting services, generating abusive traffic or testing beyond authorization.

## Security expectations

Keep secrets out of frontend code and committed files. Validate user input and upstream URLs, treat fetched content as untrusted, and avoid unsafe HTML injection. Maintain bounded upstream requests and caching; review CORS settings when changing the Worker. Public badge data is not a reason to request private account access.

Reports will be reviewed when maintainers are available. No guaranteed response time, bounty, or promise of support for older revisions is made.
