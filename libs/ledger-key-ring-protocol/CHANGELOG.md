# @ledgerhq/ledger-key-ring-protocol

## 1.4.1

### Patch Changes

- [#282](https://github.com/LedgerHQ/ts-libs/pull/282) [`4fc67d2`](https://github.com/LedgerHQ/ts-libs/commit/4fc67d2eaa378fbec4c6e87d9f05a91c8647d16c) Thanks [@renovate-operator-ledger](https://github.com/apps/renovate-operator-ledger)! - Remove the unused `api` field from `MockSDK`.
- Updated dependencies [[`ccdf6c5`](https://github.com/LedgerHQ/ts-libs/commit/ccdf6c5ef23fde06edae0f904799d512460bc5a8)]:
  - @ledgerhq/hw-ledger-key-ring-protocol@1.2.2

## 1.4.0

### Minor Changes

- [#219](https://github.com/LedgerHQ/ts-libs/pull/219) [`1a5fad3`](https://github.com/LedgerHQ/ts-libs/commit/1a5fad3cf4df436fe2b8a69a5386337e99ebed64) Thanks [@gre-ledger](https://github.com/gre-ledger)! - Use the global WebSocket instead of the abandoned isomorphic-ws and drop ws from runtime dependencies (Node consumers need Node 22+)

### Patch Changes

- Updated dependencies [[`0d3f27c`](https://github.com/LedgerHQ/ts-libs/commit/0d3f27c84efc2198240ec98af271ad8324e64ac1), [`4e80370`](https://github.com/LedgerHQ/ts-libs/commit/4e8037018f7415f33e874818a8cce6060a1c2547), [`fbfd4c1`](https://github.com/LedgerHQ/ts-libs/commit/fbfd4c1b51e0ff91cfc7fbaf4d5e87318ec39944)]:
  - @ledgerhq/hw-ledger-key-ring-protocol@1.2.1

## 1.3.1

### Patch Changes

- [#250](https://github.com/LedgerHQ/ts-libs/pull/250) [`4598ef9`](https://github.com/LedgerHQ/ts-libs/commit/4598ef9bdac5f3c9c3516447eaa7ecef2962dcd6) Thanks [@renovate-operator-ledger](https://github.com/apps/renovate-operator-ledger)! - chore(deps): update dependency ws to v8.23.1
  
  - Updated `ws` to `8.23.1`
- Updated dependencies [[`eccfa75`](https://github.com/LedgerHQ/ts-libs/commit/eccfa755ecbc5dc6e43cdf8d1aac9220d76c2e2e)]:
  - @ledgerhq/auth@0.4.0

## 1.3.0

### Minor Changes

- [#239](https://github.com/LedgerHQ/ts-libs/pull/239) [`5ccf887`](https://github.com/LedgerHQ/ts-libs/commit/5ccf887452b2fc051420ffeba6fe717059f52b5c) Thanks [@michalmisiejuk-ext-collab](https://github.com/michalmisiejuk-ext-collab)! - Add signStreamCloseWithDevice and sendStreamCloseWithDevice to TrustchainSDK (a full implementation, such as a test fake, needs them): sign the close of a stream before creating its next generation, send it afterwards, when closeStreamWithDevice can no longer find it

- [#193](https://github.com/LedgerHQ/ts-libs/pull/193) [`f53ac36`](https://github.com/LedgerHQ/ts-libs/commit/f53ac36ca93949be645413dd5d555baa9062df0b) Thanks [@michalmisiejuk-ext-collab](https://github.com/michalmisiejuk-ext-collab)! - Add useDeviceJwt, cacheDeviceJwt and hasOwnDeviceJwt to TrustchainSDK (a full implementation, such as a test fake, needs them too), and log the device in once when the backend refuses a cached device login. After a refreshed or renewed login, a permission refusal now throws TrustchainNotAllowed and a path mismatch TrustchainOutdated, instead of the raw HTTP error

- [#197](https://github.com/LedgerHQ/ts-libs/pull/197) [`082a6ac`](https://github.com/LedgerHQ/ts-libs/commit/082a6ac445df2331fc898a2623a50db03a3f69ae) Thanks [@michalmisiejuk-ext-collab](https://github.com/michalmisiejuk-ext-collab)! - LkrpIdentityProvider now renews an expiring or expired Keycloak token by refreshing the IdP token of its last login (GET /openid/v1/token/refresh) and exchanging it again, instead of signing a new challenge. It logs in again when the refresh fails or the trustchain or member changed since.

- [#192](https://github.com/LedgerHQ/ts-libs/pull/192) [`b51ffc1`](https://github.com/LedgerHQ/ts-libs/commit/b51ffc11f0a5211841d88b5b058e75d4a7ea962d) Thanks [@michalmisiejuk-ext-collab](https://github.com/michalmisiejuk-ext-collab)! - Add getStreams, getApplicationStream, addMemberToApplicationWithDevice, addMemberToStreamWithDevice, createStreamWithDevice, prepareApplicationStreamRotationWithDevice, closeApplicationStreamWithDevice and closeStreamWithDevice to TrustchainSDK (a full implementation, such as a test fake, needs them), and softwareMemberPermissions to getOrCreateTrustchain. addMember now refuses a closed application stream (TrustchainEjected, as restoreTrustchain) and permissions that do not fit in 32 bits. A failed JWT refresh is logged without its request, which carried the JWT

### Patch Changes

- [#246](https://github.com/LedgerHQ/ts-libs/pull/246) [`176f59c`](https://github.com/LedgerHQ/ts-libs/commit/176f59c7d1d006be284a8e475f767749a52c44f1) Thanks [@michalmisiejuk-ext-collab](https://github.com/michalmisiejuk-ext-collab)! - getMembers and getOrCreateTrustchain recognise the caller whatever the case of its public key, like removeMember: getOrCreateTrustchain returns restored, not updated, for an existing member. MockSDK does the same in every caller check

- [#210](https://github.com/LedgerHQ/ts-libs/pull/210) [`4cbc7f2`](https://github.com/LedgerHQ/ts-libs/commit/4cbc7f2e0db64dc62efbf7edfbf66a1a8c172ab6) Thanks [@michalmisiejuk-ext-collab](https://github.com/michalmisiejuk-ext-collab)! - getStreams leaves out the root stream with the new root-path parsing of hw-ledger-key-ring-protocol

- [#241](https://github.com/LedgerHQ/ts-libs/pull/241) [`efd4195`](https://github.com/LedgerHQ/ts-libs/commit/efd4195b85e152168e70e0e07b926ad65cacef21) Thanks [@michalmisiejuk-ext-collab](https://github.com/michalmisiejuk-ext-collab)! - createStreamWithDevice refuses a first generation other than 0' and a generation that skips the next one

- [#240](https://github.com/LedgerHQ/ts-libs/pull/240) [`50051fe`](https://github.com/LedgerHQ/ts-libs/commit/50051fee08d72f3529da7f121d54737ee46b4137) Thanks [@michalmisiejuk-ext-collab](https://github.com/michalmisiejuk-ext-collab)! - removeMember refuses a caller without the OWNER permissions before the stream is closed, compares ids ignoring case, like addMember, and throws TrustchainEjected when the caller is not a member
- Updated dependencies [[`b51ffc1`](https://github.com/LedgerHQ/ts-libs/commit/b51ffc11f0a5211841d88b5b058e75d4a7ea962d), [`eeb341e`](https://github.com/LedgerHQ/ts-libs/commit/eeb341e317b7f8ee2746fe85e929a7d42f7818bd), [`4cbc7f2`](https://github.com/LedgerHQ/ts-libs/commit/4cbc7f2e0db64dc62efbf7edfbf66a1a8c172ab6)]:
  - @ledgerhq/hw-ledger-key-ring-protocol@1.2.0
  - @ledgerhq/auth@0.3.0
  - @ledgerhq/hw-transport@6.37.1

## 1.2.2

### Patch Changes

- [#195](https://github.com/LedgerHQ/ts-libs/pull/195) [`b095d58`](https://github.com/LedgerHQ/ts-libs/commit/b095d58233a21c37f4a16d2651ab47357da3f1f0) Thanks [@gre-ledger](https://github.com/gre-ledger)! - Bump ws to 8.23.0 and axios to 1.21.1
- Updated dependencies [[`b095d58`](https://github.com/LedgerHQ/ts-libs/commit/b095d58233a21c37f4a16d2651ab47357da3f1f0)]:
  - @ledgerhq/live-network@3.4.1

## 1.2.1

### Patch Changes

- Updated dependencies [[`376a320`](https://github.com/LedgerHQ/ts-libs/commit/376a320f5e611e8c49c5cac86d4ab44c2c40e92a)]:
  - @ledgerhq/live-network@3.4.0

## 1.2.0

### Minor Changes

- [#173](https://github.com/LedgerHQ/ts-libs/pull/173) [`b8d7a12`](https://github.com/LedgerHQ/ts-libs/commit/b8d7a1231d71a0f0b98bc768513ecb0d318ef3f1) Thanks [@thesan](https://github.com/thesan)! - Drop the @ledgerhq/source export condition, so consumers that enable it read the built declarations instead of compiling the sources

### Patch Changes

- [#171](https://github.com/LedgerHQ/ts-libs/pull/171) [`c8d2d68`](https://github.com/LedgerHQ/ts-libs/commit/c8d2d682f5492433a14b3b7838e21ef0d890df4c) Thanks [@thesan](https://github.com/thesan)! - Type-check the sources without implicit any or DOM types
- Updated dependencies [[`c8d2d68`](https://github.com/LedgerHQ/ts-libs/commit/c8d2d682f5492433a14b3b7838e21ef0d890df4c), [`b8d7a12`](https://github.com/LedgerHQ/ts-libs/commit/b8d7a1231d71a0f0b98bc768513ecb0d318ef3f1)]:
  - @ledgerhq/hw-ledger-key-ring-protocol@1.1.0
  - @ledgerhq/logs@6.20.0
  - @ledgerhq/live-network@3.3.0
  - @ledgerhq/auth@0.2.0
  - @ledgerhq/hw-transport@6.37.0

## 1.1.0

### Minor Changes

- [#163](https://github.com/LedgerHQ/ts-libs/pull/163) [`ebc9afe`](https://github.com/LedgerHQ/ts-libs/commit/ebc9afe6d4941bcd390cfd01d10ccc8d20ac93de) Thanks [@ovoronkov-ledger](https://github.com/ovoronkov-ledger)! - Stop reporting expected QR code pairing errors (NoTrustchainInitialized, TrustchainAlreadyInitialized, InvalidDigitsError) with console.error

### Patch Changes

- [#158](https://github.com/LedgerHQ/ts-libs/pull/158) [`ab958b4`](https://github.com/LedgerHQ/ts-libs/commit/ab958b4fb2f19ff2e2d2e9e85ad099906ecea1ec) Thanks [@gre-ledger](https://github.com/gre-ledger)! - Bump `zod` to 4.6.7
- Updated dependencies [[`ab958b4`](https://github.com/LedgerHQ/ts-libs/commit/ab958b4fb2f19ff2e2d2e9e85ad099906ecea1ec)]:
  - @ledgerhq/auth@0.1.1
  - @ledgerhq/hw-transport@6.36.1
  - @ledgerhq/hw-ledger-key-ring-protocol@1.0.1

## 1.0.0

### Major Changes

- [#136](https://github.com/LedgerHQ/ts-libs/pull/136) [`34e071c`](https://github.com/LedgerHQ/ts-libs/commit/34e071cded156e78fa8994b58248656512e920e9) Thanks [@gre-ledger](https://github.com/gre-ledger)! - Upgrade @noble/curves, @noble/hashes and @noble/ciphers to v2 (ESM-only, `.js` subpath imports).
  
  Breaking: the CJS entry now `require`s ESM-only packages. Consumers need Node >= 20.19 / 22.12 (or a bundler), and their Jest configs must transform `@noble`:
  
  ```diff
  +  transform: { "^.+\\.(ts|tsx|js)$": ["@swc/jest", { jsc: { target: "es2022" } }] },
  +  transformIgnorePatterns: ["/node_modules/(?!(\\.pnpm/)?@noble)"],
  ```

### Patch Changes

- [#134](https://github.com/LedgerHQ/ts-libs/pull/134) [`a9d3f3e`](https://github.com/LedgerHQ/ts-libs/commit/a9d3f3e1b90a4cca9842d87a107a16b1de3afd3c) Thanks [@gre-ledger](https://github.com/gre-ledger)! - Remove unused @reduxjs/toolkit and axios devDependencies
- Updated dependencies [[`640e199`](https://github.com/LedgerHQ/ts-libs/commit/640e19985efe86aaa2014145fdec930d6e7c2d72), [`34e071c`](https://github.com/LedgerHQ/ts-libs/commit/34e071cded156e78fa8994b58248656512e920e9)]:
  - @ledgerhq/hw-ledger-key-ring-protocol@1.0.0

## 0.24.0

### Minor Changes

- [#119](https://github.com/LedgerHQ/ts-libs/pull/119) [`1117c90`](https://github.com/LedgerHQ/ts-libs/commit/1117c9041ac71dc61dc69f7b09e984f7f881b359) Thanks [@gre-ledger](https://github.com/gre-ledger)! - Move the packages from the ledger-live monorepo to ts-libs.
  
  `@ledgerhq/types-devices` is no longer a dependency of `@ledgerhq/ledger-key-ring-protocol` (it was unused in `src/`).
  
  The `exports` maps drop the `./*`, `./lib/*` and `./lib-es/*` wildcards and list each module explicitly. `@ledgerhq/hw-ledger-key-ring-protocol` exposes `./ApduDevice`, `./CommandBlock` and `./Crypto`; `@ledgerhq/ledger-key-ring-protocol` exposes `./api`, `./errors`, `./index`, `./qrcode/index`, `./store`, `./types`, `./utils` and `./__mocks__/challenge`. Any other deep import (including `lib/*` and `lib-es/*` paths) no longer resolves.

### Patch Changes

- Updated dependencies [[`780fa8a`](https://github.com/LedgerHQ/ts-libs/commit/780fa8a6539909b9b98999a91093ac19635222d2), [`1117c90`](https://github.com/LedgerHQ/ts-libs/commit/1117c9041ac71dc61dc69f7b09e984f7f881b359), [`83c97b7`](https://github.com/LedgerHQ/ts-libs/commit/83c97b720eb8de3992b9df085b78abe10fd5d1e3)]:
  - @ledgerhq/live-network@3.2.0
  - @ledgerhq/hw-ledger-key-ring-protocol@0.14.0
