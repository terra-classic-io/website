## Hyperlane contracts and Warp routes

Hyperlane connects Terra Classic with BNB Smart Chain, Ethereum, and Solana. The documented Warp routes include LUNC and USTC, as well as WBTC, WETH and PAXG routes between Ethereum and Terra Classic.

The live security panel above reads validator announcements, checkpoint indexes, and the validator sets configured in the destination ISMs. Human-readable operator names are maintained separately from the on-chain security state.

## Governance & multisig administration

For current members, attributed operator names, administrative approval thresholds, proposals, and selected contract authorities, open [Hyperlane Governance](/docs/develop/hyperlane/governance). Membership is loaded from each network independently; names are maintained separately and do not determine who is authorized to sign.

| Network | Administration | Account reference | Current configuration |
| --- | --- | --- | --- |
| BNB Smart Chain | Safe | `0x4d78A2182a7Cd3a370D73E6651EF4B32C2dd8BDb` — [BscScan](https://bscscan.com/address/0x4d78A2182a7Cd3a370D73E6651EF4B32C2dd8BDb) | Read dynamically in Hyperlane Governance. |
| Ethereum | Safe | `0x4d78A2182a7Cd3a370D73E6651EF4B32C2dd8BDb` — [Etherscan](https://etherscan.io/address/0x4d78A2182a7Cd3a370D73E6651EF4B32C2dd8BDb) | Read dynamically in Hyperlane Governance. |
| Solana | Squads | Configuration `De1McrvkHNCTs8aYrirqdRVyWcK7DTtEJyMnqGe7gVhr` — [Solscan](https://solscan.io/account/De1McrvkHNCTs8aYrirqdRVyWcK7DTtEJyMnqGe7gVhr) | Read dynamically in Hyperlane Governance. |
| Terra Classic | On-chain governance | Module `terra10d07y265gmmuvt4z0w9aw880jnsr700juxf95n` | Chain proposal process; each contract's authority must be checked separately. |

Ethereum and BNB Smart Chain have separate Safe accounts even though their addresses match. The Solana configuration account is distinct from the referenced Squads vault `UyvAB4vzpbzUfSQP4uStLPz2Td1coSJcosCRGV4vHmr`, which can hold assets or authorities. These are administration references, not bridge deposit destinations.

### Administrative approvals and message verification

The **ISM signature threshold** in the live security panel governs verification of cross-chain messages. The **multisig approval threshold** governs administrative transactions, such as changes to fee or security settings where the account has authority. These thresholds and their signing addresses are separate and must be verified independently.

The IGP handles payments for relaying messages to destination chains; the ISM verifies incoming cross-chain messages. An operator's validator checkpoint signing address can differ from its Safe or Squads member address. The validator directory above identifies checkpoint signers, not administrative multisig members.

### Transfer verification

A proposal, an announced administrator, or a pending owner is not proof of an executed ownership transfer. The [live authority panel](/docs/develop/hyperlane/governance/contracts) reads selected current owners, pending owners and other authorities independently. Its check time and source failures are displayed. These reads cover specific roles and are not a complete audit of contract control.

### WBTC, WETH and PAXG routes

The Terra Classic router addresses below were published in the [maintainer's ownership proposal](https://discourse.luncgoblins.com/t/claim-ownership-of-the-wbtc-weth-and-paxg-warp-routes-for-governance/606). Their Ethereum peers were read from the Terra routers' enrolled routes on **1 December 2026**. Both sides are included in the governance authority panel; current ownership is read dynamically.

| Asset | Terra Classic router | Ethereum collateral router |
| --- | --- | --- |
| WBTC | `terra1gepfs6d5kp6uvpq3w8s65n3fz77tuceze962wel50tznenq49ckssgt4s7` | [0xa1ceaf411185de1d532bedbc7c1206a8ea52786f](https://etherscan.io/address/0xa1ceaf411185de1d532bedbc7c1206a8ea52786f) |
| WETH | `terra14nna7hca7t9h7u39gumlplw92j7syavull70ju0haz80akqcsxsqp5s2kr` | [0x950f1880d15724349c6d783e7bcdbf6164840558](https://etherscan.io/address/0x950f1880d15724349c6d783e7bcdbf6164840558) |
| PAXG | `terra1k099akkvt99hr8f633ywecwmk4c2etcgg9y8lead24qxseq97mnspxzlyq` | [0x723f21ec446564b0f5fe2607e7faaadae8d35828](https://etherscan.io/address/0x723f21ec446564b0f5fe2607e7faaadae8d35828) |

## Contract address verification

The core and Warp route contract addresses and token mints in the following sections were last checked against the [Hyperlane Registry](https://github.com/hyperlane-xyz/hyperlane-registry) on **September 3, 2026**. The additional asset routes and administrative references above have separate sources and dates. Verify the registry and the relevant block explorer before signing a transaction.

## Terra Classic core contracts

These contracts provide the core Hyperlane messaging and validator infrastructure on Terra Classic.

| Component | Address |
| --- | --- |
| Mailbox | `0x4b911a4e9984913279a709a623f2120ba0c0a3967acd026b1301894398a96fed` |
| Interchain Security Module | `0xe5c4262ca68f0f794ec1d1697b7f2632b8474989032b4ab4b16c0aa8216175bc` |
| Interchain Gas Paymaster | `0x5f793ba34a28e104c505896601bef42d414dc20313654fd8cab911b36efe522e` |
| Merkle Tree Hook | `0x3c7e0d10013db710c6b8322dab479e3f0950fc1dbe49a1cf3e9950429db9f8ca` |
| Validator Announce | `0x42e7b6e599b20c160b328b92453f2a9c63446e3be3a5a465bc31ba7d4a26f3f0` |

Verify these values in the registry's [Terra Classic core deployment](https://github.com/hyperlane-xyz/hyperlane-registry/blob/main/chains/terraclassic/addresses.yaml).

## Terra Classic Warp route contracts

LUNC and USTC are native bank-module denominations on Terra Classic, not CW20 tokens. The addresses below are the CosmWasm Hyperlane Warp route contracts that lock and release the native assets.

| Asset | Native denomination | Warp route contract | Explorer |
| --- | --- | --- | --- |
| LUNC | `uluna` | `terra1m7jcqxfn4hd7q4sywhw508nxshaf078c4vh83y0ts43y9tlp9dcs50cggy` | [Terra Finder](https://finder.terraclassic.community/mainnet/address/terra1m7jcqxfn4hd7q4sywhw508nxshaf078c4vh83y0ts43y9tlp9dcs50cggy) |
| USTC | `uusd` | `terra1qu3x6vhk4y6w6erhmedzfp2ug53qm5nwpyarxveqa7tvwg0telxqvd3ccf` | [Terra Finder](https://finder.terraclassic.community/mainnet/address/terra1qu3x6vhk4y6w6erhmedzfp2ug53qm5nwpyarxveqa7tvwg0telxqvd3ccf) |

## LUNC on connected networks

| Network | Token contract or mint | Explorer |
| --- | --- | --- |
| BNB Smart Chain | `0x481095ecEd7A907e7f390b6226F53a66D379e6e2` | [BscScan](https://bscscan.com/token/0x481095eced7a907e7f390b6226f53a66d379e6e2) |
| Ethereum | `0xA4bc47a4C5461eB0E59A585a21A1222EF7544Ac6` | [Etherscan](https://etherscan.io/token/0xa4bc47a4c5461eb0e59a585a21a1222ef7544ac6) |
| Solana | `8dxTo5reLtvRDx3Q8WEP33Uj2C5u6372EygJdNbsLFKG` | [Solscan](https://solscan.io/token/8dxTo5reLtvRDx3Q8WEP33Uj2C5u6372EygJdNbsLFKG) |

The LUNC Solana mint is controlled through the Hyperlane Warp route program `Dd3ajD8WbEyx7z3HqPnDyvUgFqEBzvF1VePjYd1NGnbr`. The mint and Warp route program are different addresses.

## USTC on connected networks

| Network | Token contract or mint | Explorer |
| --- | --- | --- |
| BNB Smart Chain | `0xfC067fd98FD123fC2cAd72d040AF60a523274339` | [BscScan](https://bscscan.com/token/0xfc067fd98fd123fc2cad72d040af60a523274339) |
| Ethereum | `0xf49408beb319aeCe3E8B3550a5C750C19b3F1e51` | [Etherscan](https://etherscan.io/token/0xf49408beb319aece3e8b3550a5c750c19b3f1e51) |
| Solana | `GNUbsF5mrurtDzNc65HipN5Fyzzzqbj5UonLNhj9frjF` | [Solscan](https://solscan.io/token/GNUbsF5mrurtDzNc65HipN5Fyzzzqbj5UonLNhj9frjF) |

The USTC Solana mint is controlled through the Hyperlane Warp route program `7CUdBt1Qn2R2StE7MDPhQW2EhmnGg8zKK8oJXwAGEoyf`. The mint and Warp route program are different addresses.

## Verification sources

- [Terra Classic chain metadata and core contracts](https://github.com/hyperlane-xyz/hyperlane-registry/tree/main/chains/terraclassic)
- [LUNC Warp route configuration](https://github.com/hyperlane-xyz/hyperlane-registry/blob/main/deployments/warp_routes/LUNC/bsc-ethereum-solanamainnet-terraclassic-config.yaml)
- [USTC Warp route configuration](https://github.com/hyperlane-xyz/hyperlane-registry/blob/main/deployments/warp_routes/USTC/bsc-ethereum-solanamainnet-terraclassic-config.yaml)
- [Terra Classic Bridge](https://terraclassic-bridge.xyz/)
- [Terra Classic Bridge Monitor](https://monitor.terraclassic-bridge.xyz/) — operational monitoring of the relayer, operator balances, and validator checkpoints.

For validator infrastructure and operations, continue with [Run a Hyperlane validator](/docs/develop/hyperlane/validator).
