## Understanding administrative powers

An operational contract owner, a pending owner, a CosmWasm migration admin, and a Solana program upgrade authority can be different accounts. The authority panel covers eight Terra Classic contracts, the documented EVM owners and ProxyAdmin owners, and three Solana program upgrade authorities. It does not verify every authority, EVM proxy linkage, Safe module or guard configuration, or Solana operational owner.

The WBTC, WETH and PAXG Terra Classic router references come from the [maintainer's ownership proposal](https://discourse.luncgoblins.com/t/claim-ownership-of-the-wbtc-weth-and-paxg-warp-routes-for-governance/606). Their Ethereum counterparts were obtained from each Terra router's enrolled Ethereum route on **1 December 2026** and their Ethereum owner reads matched the Safe on that date. The dashboard reads owners again on refresh; it does not treat the proposal or that past check as proof of a completed transfer today. The inventory does not automatically discover newly deployed contracts or replacement multisigs.

On Solana, the [deployment inventory](https://github.com/terra-classic-hyperlane/cw-hyperlane/blob/main/terraclassic/doc/HYPERLANE_DEPLOYMENT-MAINNET_EN.md) identifies `De1McrvkHNCTs8aYrirqdRVyWcK7DTtEJyMnqGe7gVhr` as the Squads configuration account and `UyvAB4vzpbzUfSQP4uStLPz2Td1coSJcosCRGV4vHmr` as its vault. The vault reference comes from that inventory; the panel reads the configuration account independently. Neither address is a bridge deposit destination.

For the network-wide voting process, see [Terra Classic Governance](/docs/learn/governance). For deployment addresses, see [Contracts and Warp routes](/docs/develop/hyperlane/contracts).
