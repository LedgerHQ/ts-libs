---
"@ledgerhq/ledger-key-ring-protocol": patch
---

getMembers and getOrCreateTrustchain recognise the caller whatever the case of its public key, like removeMember: getOrCreateTrustchain returns restored, not updated, for an existing member. MockSDK does the same in every caller check
