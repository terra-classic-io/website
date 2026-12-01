import type { HyperlaneOperator } from "../types/hyperlane-operators";

// Identity metadata only. Never use this directory to decide membership, quorum,
// permissions or current ownership. Keep old bindings for historical attribution.
// A name is reported by an operator/maintainer; blockchain reads verify membership,
// not the identity or custody of the person behind a key.
const decemberAttribution = {
  source: "Terra Classic validators Telegram group",
  reportedOn: "2026-12-01",
} as const;
export const hyperlaneOperators: readonly HyperlaneOperator[] = [
  {
    id: "averachain",
    name: "Averachain",
    checkpoints: [
      { address: "0x841ecf88f93aC4Eb7E4a0E6854d1b6E0bAE8CE57" },
      { address: "0x71b2b8c36a0c76b74be92eb7915e26a69b3b03eb", name: "Averachain (former signing address)" },
    ],
    administration: [
      { address: "0x867f9CE9F0D7218b016351CB6122406E6D247a5e", networks: ["ethereum", "bsc"], attribution: decemberAttribution },
      { address: "BirXd4QDxfq2vx9LGqgXXSgZrjT81rhoFGUbQRWDEf1j", networks: ["solana"], attribution: decemberAttribution },
    ],
  },
  {
    id: "burnitall",
    name: "BurnItAll",
    checkpoints: [{ address: "0x5c374754892ebac52702475726b67f822efdfacc" }],
    administration: [
      { address: "0x45186a7743BA0CA4966615e8d8326E5D4B1276Ea", networks: ["ethereum", "bsc"], attribution: decemberAttribution },
      { address: "Go4LbhxTZX6gfvSEV1aN9MfqbLUqLNmqZEY32BencyXY", networks: ["solana"], attribution: decemberAttribution },
    ],
  },
  {
    id: "darksun",
    name: "DarkSun",
    checkpoints: [{ address: "0xe6bb040164a0ebbcb7e2d584f066c8b57dd74383" }],
    administration: [
      { address: "0xd88281867bDA3408e7DD783d5612a478F8e38184", networks: ["ethereum", "bsc"], attribution: decemberAttribution },
      { address: "CtZFtWhCfCQvwekkpqAVPcDfwSb5kpBXkX1hxcGrE21K", networks: ["solana"], attribution: decemberAttribution },
    ],
  },
  {
    id: "lunc-goblins",
    name: "LUNC Goblins",
    checkpoints: [{ address: "0x0c737caf34a1b8ae4a285c5e94726de6d9b7e028" }],
    administration: [
      { address: "0xCcC643655C52030dadA950b28d8c09063cfe7716", networks: ["ethereum", "bsc"], attribution: decemberAttribution },
      { address: "BQPkvq6eDe23S89m5WY2mFtJ7nbTkxVq9jfxdDusV31s", networks: ["solana"], attribution: decemberAttribution },
    ],
  },
  {
    id: "tcv",
    name: "TCV",
    checkpoints: [{ address: "0x1afd3d07abd2aaa19a9f7993f334a926e253b90c" }],
    administration: [
      { address: "0xD14228A308D6656e96ad688E4FB490AF9c71d007", networks: ["ethereum", "bsc"], attribution: decemberAttribution },
      { address: "6zRXUSgpuLzKtzPtMYTYRXihBTd7R9diRXy2x3q6mz8s", networks: ["solana"], attribution: decemberAttribution },
    ],
  },
  {
    id: "bumeo",
    name: "Bumeo",
    // Checkpoint attribution: maintainer delivery report, topic 563.
    checkpoints: [{ address: "0xa10f3648366fe14b2e6253a0aebb9103512fa808" }],
    administration: [
      { address: "0x21B658CE670b95543bD72Aafb1a6547a80a8E61f", networks: ["ethereum", "bsc"], attribution: decemberAttribution },
      // Listed as LL69 in the Telegram Solana address list.
      { address: "DGz7bPUQh2rXMuzUyvQXoDsmRMSgoanJ4aATizrZkib6", networks: ["solana"], attribution: decemberAttribution },
    ],
  },
];
