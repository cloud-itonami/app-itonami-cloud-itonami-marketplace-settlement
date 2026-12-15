export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-marketplace-settlement" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-marketpl-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.marketplacesettlement" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiMarketplaceSet" as const;
export const ONTOLOGY_DISPLAY_NAME = "Federated Marketplace Multi-Seller Settlement" as const;
export const ONTOLOGY_SUMMARY = "Ontology for splitting a single buyer payment into N seller payouts across a multi-vendor marketplace without operator custody." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/marketplace-settlement-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MarketplaceOrder": "entityId",
  "SellerPayout": "entityId",
  "SettlementPhase": "entityId",
  "SettlementRail": "entityId",
  "SettlementAdvisor": "entityId",
  "SettlementGovernor": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "compute-payout-allocation": {
    "objectType": "SellerPayout",
    "primaryKey": "entityId"
  },
  "advance-settlement-phase": {
    "objectType": "SettlementPhase",
    "primaryKey": "entityId"
  },
  "release-seller-payout": {
    "objectType": "SellerPayout",
    "primaryKey": "entityId"
  },
  "register-settlement-rail": {
    "objectType": "SettlementRail",
    "primaryKey": "entityId"
  },
  "activate-settlement-governor": {
    "objectType": "SettlementGovernor",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
