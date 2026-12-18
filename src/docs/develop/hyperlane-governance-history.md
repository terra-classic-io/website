## Reading historical activity

The panel refreshes every two minutes, with a server cache of up to one minute. Each source has its own check time and availability. An unavailable source does not mean there are no proposals or pending transactions. Historical data is bounded and does not represent a complete audit trail.

Terra Classic proposals are matched by exact contract fields in their on-chain messages against the maintained Hyperlane inventory, including the WBTC, WETH and PAXG routers. Text-only proposals and forum discussions are not automatically classified as administrative actions. Live tallies are voting-power amounts, not forecasts of whether a proposal will pass.

Safe membership and thresholds are read from public RPCs, with an explicitly labelled Safe Transaction Service fallback. Pending transactions and confirmations come from that service: approvals collected before execution are not necessarily on-chain. They are recorded approvals, not an independent validation of every signature. Current membership is used to count pending confirmations when available. Solana proposal states, membership and member permissions are read from Squads v4 accounts. Closed proposal accounts are absent from Solana history, and associated Solana instructions must be reviewed in Squads.

A recorded approval threshold does not prove execution. The current member list does not establish membership at the time of a past signature. Old address-to-name bindings are retained to label historical approvals.
