import { hyperlaneNetworkConfiguration } from "../data/hyperlane-networks";
import type { HyperlaneSecuritySnapshot, HyperlaneValidatorSnapshot } from "../types/hyperlane";

export function partitionValidators(snapshot: HyperlaneSecuritySnapshot) {
  const membershipComplete = hyperlaneNetworkConfiguration.destinations.every((destination) =>
    snapshot.routes.some((route) => route.id === destination.id && route.status === "ready"),
  );
  return {
    membershipComplete,
    primary: snapshot.validators.filter((validator) => !membershipComplete || validator.routes.length > 0 || validator.announced !== true),
    otherAnnounced: membershipComplete
      ? snapshot.validators.filter((validator) => validator.routes.length === 0 && validator.announced === true)
      : [],
  };
}

export function checkpointLabel(validator: HyperlaneValidatorSnapshot, latestIndex?: number): string {
  if (validator.checkpointCurrent === true) return `Checkpoint #${validator.checkpointIndex ?? "–"}`;
  if (validator.checkpointCurrent === false && validator.checkpointIndex !== undefined && latestIndex !== undefined) {
    return `Checkpoint #${validator.checkpointIndex} · latest expected #${latestIndex}`;
  }
  return validator.checkpointIndex === undefined
    ? "Checkpoint unavailable"
    : `Checkpoint #${validator.checkpointIndex} · freshness unknown`;
}
