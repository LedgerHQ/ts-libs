# @ledgerhq/hw-ledger-key-ring-protocol

## 1.2.2

### Patch Changes

- [#282](https://github.com/LedgerHQ/ts-libs/pull/282) [`ccdf6c5`](https://github.com/LedgerHQ/ts-libs/commit/ccdf6c5ef23fde06edae0f904799d512460bc5a8) Thanks [@renovate-operator-ledger](https://github.com/apps/renovate-operator-ledger)! - chore(deps): update tooling (minor)
  
  - Updated `oxlint` to `1.98.0`
  - Updated `typescript` to `7.1.2`

## 1.2.1

### Patch Changes

- [#265](https://github.com/LedgerHQ/ts-libs/pull/265) [`0d3f27c`](https://github.com/LedgerHQ/ts-libs/commit/0d3f27c84efc2198240ec98af271ad8324e64ac1) Thanks [@renovate-operator-ledger](https://github.com/apps/renovate-operator-ledger)! - chore(deps): update dependency @noble/ciphers to v2.5.0
  
  - Updated `@noble/ciphers` to `2.5.0`

- [#266](https://github.com/LedgerHQ/ts-libs/pull/266) [`4e80370`](https://github.com/LedgerHQ/ts-libs/commit/4e8037018f7415f33e874818a8cce6060a1c2547) Thanks [@renovate-operator-ledger](https://github.com/apps/renovate-operator-ledger)! - chore(deps): update dependency @noble/curves to v2.5.0
  
  - Updated `@noble/curves` to `2.5.0`

- [#267](https://github.com/LedgerHQ/ts-libs/pull/267) [`fbfd4c1`](https://github.com/LedgerHQ/ts-libs/commit/fbfd4c1b51e0ff91cfc7fbaf4d5e87318ec39944) Thanks [@renovate-operator-ledger](https://github.com/apps/renovate-operator-ledger)! - chore(deps): update dependency @noble/hashes to v2.5.0
  
  - Updated `@noble/hashes` to `2.5.0`

## 1.2.0

### Minor Changes

- [#192](https://github.com/LedgerHQ/ts-libs/pull/192) [`b51ffc1`](https://github.com/LedgerHQ/ts-libs/commit/b51ffc11f0a5211841d88b5b058e75d4a7ea962d) Thanks [@michalmisiejuk-ext-collab](https://github.com/michalmisiejuk-ext-collab)! - Keep child streams given before their parent in StreamTree.from

- [#210](https://github.com/LedgerHQ/ts-libs/pull/210) [`4cbc7f2`](https://github.com/LedgerHQ/ts-libs/commit/4cbc7f2e0db64dc62efbf7edfbf66a1a8c172ab6) Thanks [@michalmisiejuk-ext-collab](https://github.com/michalmisiejuk-ext-collab)! - Fix the key SoftwareDevice derives or reads for a stream below the stream that holds its key, so it matches the device. readKey and StreamTreeCipher return a different key there than earlier versions. getPublishKeyEvent also returns the path of the stream that holds the key. DerivationPath.toIndexArray parses the root path ("", "m", "m/") as [] instead of [NaN], so StreamTree.update on the root stream replaces it, and a derived stream with an empty path is refused. It throws on any other malformed component (empty, not a number, above 2^31 - 1) instead of returning NaN, which the device encoding wrote as 0

### Patch Changes

- Updated dependencies []:
  - @ledgerhq/hw-transport@6.37.1

## 1.1.0

### Minor Changes

- [#173](https://github.com/LedgerHQ/ts-libs/pull/173) [`b8d7a12`](https://github.com/LedgerHQ/ts-libs/commit/b8d7a1231d71a0f0b98bc768513ecb0d318ef3f1) Thanks [@thesan](https://github.com/thesan)! - Drop the @ledgerhq/source export condition, so consumers that enable it read the built declarations instead of compiling the sources

### Patch Changes

- [#171](https://github.com/LedgerHQ/ts-libs/pull/171) [`c8d2d68`](https://github.com/LedgerHQ/ts-libs/commit/c8d2d682f5492433a14b3b7838e21ef0d890df4c) Thanks [@thesan](https://github.com/thesan)! - Type-check the sources without implicit any or DOM types
- Updated dependencies [[`b8d7a12`](https://github.com/LedgerHQ/ts-libs/commit/b8d7a1231d71a0f0b98bc768513ecb0d318ef3f1)]:
  - @ledgerhq/hw-transport@6.37.0

## 1.0.1

### Patch Changes

- Updated dependencies []:
  - @ledgerhq/hw-transport@6.36.1

## 1.0.0

### Major Changes

- [#136](https://github.com/LedgerHQ/ts-libs/pull/136) [`34e071c`](https://github.com/LedgerHQ/ts-libs/commit/34e071cded156e78fa8994b58248656512e920e9) Thanks [@gre-ledger](https://github.com/gre-ledger)! - Upgrade @noble/curves, @noble/hashes and @noble/ciphers to v2 (ESM-only, `.js` subpath imports).
  
  Breaking: the CJS entry now `require`s ESM-only packages. Consumers need Node >= 20.19 / 22.12 (or a bundler), and their Jest configs must transform `@noble`:
  
  ```diff
  +  transform: { "^.+\\.(ts|tsx|js)$": ["@swc/jest", { jsc: { target: "es2022" } }] },
  +  transformIgnorePatterns: ["/node_modules/(?!(\\.pnpm/)?@noble)"],
  ```

### Patch Changes

- [#127](https://github.com/LedgerHQ/ts-libs/pull/127) [`640e199`](https://github.com/LedgerHQ/ts-libs/commit/640e19985efe86aaa2014145fdec930d6e7c2d72) Thanks [@dependabot](https://github.com/apps/dependabot)! - Bump bip32 from 4.0.0 to 5.0.1

## 0.14.0

### Minor Changes

- [#119](https://github.com/LedgerHQ/ts-libs/pull/119) [`1117c90`](https://github.com/LedgerHQ/ts-libs/commit/1117c9041ac71dc61dc69f7b09e984f7f881b359) Thanks [@gre-ledger](https://github.com/gre-ledger)! - Move the packages from the ledger-live monorepo to ts-libs.
  
  `@ledgerhq/types-devices` is no longer a dependency of `@ledgerhq/ledger-key-ring-protocol` (it was unused in `src/`).
  
  The `exports` maps drop the `./*`, `./lib/*` and `./lib-es/*` wildcards and list each module explicitly. `@ledgerhq/hw-ledger-key-ring-protocol` exposes `./ApduDevice`, `./CommandBlock` and `./Crypto`; `@ledgerhq/ledger-key-ring-protocol` exposes `./api`, `./errors`, `./index`, `./qrcode/index`, `./store`, `./types`, `./utils` and `./__mocks__/challenge`. Any other deep import (including `lib/*` and `lib-es/*` paths) no longer resolves.

- [#119](https://github.com/LedgerHQ/ts-libs/pull/119) [`83c97b7`](https://github.com/LedgerHQ/ts-libs/commit/83c97b720eb8de3992b9df085b78abe10fd5d1e3) Thanks [@gre-ledger](https://github.com/gre-ledger)! - Use `@noble/ciphers` and `@noble/hashes` instead of Node's `crypto` and `create-hmac`, with golden vectors that pin the persisted byte format.
