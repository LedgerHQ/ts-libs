---
"@ledgerhq/ledger-key-ring-protocol": patch
---

removeMember refuses a caller without the OWNER permissions before the stream is closed, compares ids ignoring case, like addMember, and throws TrustchainEjected when the caller is not a member
