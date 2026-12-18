## Operator attribution

The administrative address-to-name mappings were presented in the Terra Classic validators Telegram group on **1 December 2026**.

Names come from a maintained operator directory. The directory never determines membership or approval thresholds. Newly added addresses appear automatically, with **Unidentified operator** until a name is confirmed. Removed addresses leave the current-member list on the next successful refresh; their identity mappings remain available to label historical approvals. A directory label alone does not establish that an address was eligible to approve a particular historical transaction.

The former Averachain checkpoint address remains identifiable separately from the newer Averachain checkpoint address.

## Different keys, different thresholds

Terra Classic proposals follow the chain's deposit and voting process. Safe and Squads transactions follow their respective administrative approval thresholds. These thresholds are separate from the ISM validator thresholds used to verify cross-chain messages. An operator may use different keys for checkpoint signing and contract administration.

A recorded quorum is not proof of execution. Safe transactions can be waiting on an earlier nonce or compete for the same nonce. Squads proposals can be affected by a time lock or a configuration change. Always review the transaction's target, messages, parameters, and current state in its source application.

## Sources

Safe membership and thresholds are read from public RPCs, with an explicitly labelled Safe Transaction Service fallback. Squads members and permissions are read from the Solana configuration account. Names are attribution metadata; they never supply fallback membership.
