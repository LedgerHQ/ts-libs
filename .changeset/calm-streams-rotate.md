---
"@ledgerhq/ledger-key-ring-protocol": minor
---

Add signStreamCloseWithDevice and sendStreamCloseWithDevice to TrustchainSDK (a full implementation, such as a test fake, needs them): sign the close of a stream before creating its next generation, send it afterwards, when closeStreamWithDevice can no longer find it
