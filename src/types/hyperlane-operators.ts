import type { GovernanceNetworkId } from "./hyperlane-governance";

export type AdministrativeNetwork = Exclude<GovernanceNetworkId, "terra">;
export type OperatorAttribution = {
  readonly source: string;
  readonly reportedOn: string;
};
export type AdministrativeAddress = {
  readonly address: string;
  readonly networks: readonly AdministrativeNetwork[];
  readonly attribution: OperatorAttribution;
};
export type HyperlaneOperator = {
  readonly id: string;
  readonly name: string;
  readonly checkpoints: readonly { readonly address: string; readonly name?: string }[];
  readonly administration: readonly AdministrativeAddress[];
};

