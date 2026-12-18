import { hyperlaneOperators } from "../data/hyperlane-validators";
import type { HyperlaneValidatorProfile } from "../types/hyperlane";
import type { GovernanceNetworkId } from "../types/hyperlane-governance";

// Preserve the existing checkpoint-directory interface for the security panel.
export const hyperlaneValidators: readonly HyperlaneValidatorProfile[] =
  hyperlaneOperators.flatMap((operator) => operator.checkpoints.map((key) => ({
    name: key.name ?? operator.name,
    address: key.address,
  })));

export function findAdministrativeOperator(network: GovernanceNetworkId, address: string) {
  if (network === "terra") return undefined;
  const normalize = (value: string) => network === "solana" ? value : value.toLowerCase();
  for (const operator of hyperlaneOperators) {
    const binding = operator.administration.find((entry) =>
      entry.networks.includes(network) && normalize(entry.address) === normalize(address),
    );
    if (binding) return { id: operator.id, name: operator.name, attribution: binding.attribution };
  }
  return undefined;
}
