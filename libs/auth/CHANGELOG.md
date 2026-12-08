# @ledgerhq/auth

## 0.4.0

### Minor Changes

- [#259](https://github.com/LedgerHQ/ts-libs/pull/259) [`eccfa75`](https://github.com/LedgerHQ/ts-libs/commit/eccfa755ecbc5dc6e43cdf8d1aac9220d76c2e2e) Thanks [@michalmisiejuk-ext-collab](https://github.com/michalmisiejuk-ext-collab)! - The Keycloak challenge request calls `fetch` without a receiver, so a browser's native `fetch`, the default or one passed in the `fetch` option, no longer throws "Illegal invocation"

## 0.3.0

### Minor Changes

- [#194](https://github.com/LedgerHQ/ts-libs/pull/194) [`eeb341e`](https://github.com/LedgerHQ/ts-libs/commit/eeb341e317b7f8ee2746fe85e929a7d42f7818bd) Thanks [@michalmisiejuk-ext-collab](https://github.com/michalmisiejuk-ext-collab)! - Add an optional IdentityProvider.refresh. AuthSDK now renews an expiring or expired token with it before authenticating again; a token that refreshAndRetryWhen rejects still leads to a new authentication

## 0.2.0

### Minor Changes

- [#173](https://github.com/LedgerHQ/ts-libs/pull/173) [`b8d7a12`](https://github.com/LedgerHQ/ts-libs/commit/b8d7a1231d71a0f0b98bc768513ecb0d318ef3f1) Thanks [@thesan](https://github.com/thesan)! - Drop the @ledgerhq/source export condition, so consumers that enable it read the built declarations instead of compiling the sources

## 0.1.1

### Patch Changes

- [#158](https://github.com/LedgerHQ/ts-libs/pull/158) [`ab958b4`](https://github.com/LedgerHQ/ts-libs/commit/ab958b4fb2f19ff2e2d2e9e85ad099906ecea1ec) Thanks [@gre-ledger](https://github.com/gre-ledger)! - Bump `zod` to 4.6.7

## 0.1.0

### Minor Changes

- [#43](https://github.com/LedgerHQ/ts-libs/pull/43) [`540c337`](https://github.com/LedgerHQ/ts-libs/commit/540c337b5f19927fbf18d4a56df2fa9a863932a7) Thanks [@thesan](https://github.com/thesan)! - Publish authentication helpers under `@ledgerhq/auth` as the replacement for
  `@ledgerhq/ledger-auth`.
