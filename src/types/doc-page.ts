import type { HyperlaneGovernanceView } from "./hyperlane-governance";
import type { DocContentSection } from "./doc-content";

export type DocPage = {
  readonly slug: string;
  readonly title: string;
  readonly summary: string;
  readonly heroImage?: {
    readonly light: string;
    readonly dark: string;
    readonly alt: string;
  };
  readonly livePanel?: "assets" | "treasury" | "governance" | "hyperlane" | "hyperlane-governance";
  readonly hyperlaneGovernanceView?: HyperlaneGovernanceView;
  readonly sections?: readonly DocContentSection[];
  readonly markdown?: string;
  readonly children?: readonly DocPage[];
};
