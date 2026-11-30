---
"@ledgerhq/auth": minor
---

Add an optional IdentityProvider.refresh. AuthSDK now renews an expiring or expired token with it before authenticating again; a token that refreshAndRetryWhen rejects still leads to a new authentication
