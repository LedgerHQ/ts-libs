---
"@ledgerhq/auth": minor
---

The Keycloak challenge request calls `fetch` without a receiver, so a browser's native `fetch`, the default or one passed in the `fetch` option, no longer throws "Illegal invocation"
