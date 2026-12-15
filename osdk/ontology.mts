import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-marketplace-settlement under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMarketplaceOrder = defineObject({
  apiName: "MarketplaceOrder",
  displayName: "Marketplace Order",
  pluralDisplayName: "Marketplace Orders",
  description: "A buyer basket containing line items belonging to different sellers, requiring multi-party settlement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    buyerId: str(),
    totalAmount: dbl(),
    currencyCode: str(),
    placedAt: ts(),
    isSettled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSellerPayout = defineObject({
  apiName: "SellerPayout",
  displayName: "Seller Payout",
  pluralDisplayName: "Seller Payouts",
  description: "An individual payout allocation to a single seller derived from a marketplace order split.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sellerId: str(),
    payoutAmount: dbl(),
    commissionRate: dbl(),
    computedAt: ts(),
    isReleased: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSettlementPhase = defineObject({
  apiName: "SettlementPhase",
  displayName: "Settlement Phase",
  pluralDisplayName: "Settlement Phases",
  description: "A named stage in the settlement lifecycle (e.g., allocation, review, release) governed by the SettlementGovernor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    startedAt: ts(),
    completedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSettlementRail = defineObject({
  apiName: "SettlementRail",
  displayName: "Settlement Rail",
  pluralDisplayName: "Settlement Rails",
  description: "An adapter or channel through which payout instructions are routed to downstream payment systems.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    railName: str(),
    endpointUrl: str(),
    isEnabled: bool(),
    lastHealthCheck: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSettlementAdvisor = defineObject({
  apiName: "SettlementAdvisor",
  displayName: "Settlement Advisor",
  pluralDisplayName: "Settlement Advisors",
  description: "The LangGraph StateGraph node that computes allocation logic and proposes payout splits.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    advisorVersion: str(),
    lastRunAt: ts(),
    isOperational: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSettlementGovernor = defineObject({
  apiName: "SettlementGovernor",
  displayName: "Settlement Governor",
  pluralDisplayName: "Settlement Governors",
  description: "The LangGraph StateGraph node that governs phase transitions and enforces settlement invariants.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    governorVersion: str(),
    lastDecisionAt: ts(),
    isEnforcing: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOrderContainsPayout = defineLink({
  apiName: "orderContainsPayout",
  one: {
    object: objMarketplaceOrder,
    metadata: {
      apiName: "payouts",
      displayName: "payouts",
      pluralDisplayName: "payouts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSellerPayout,
    metadata: {
      apiName: "order",
      displayName: "order",
      pluralDisplayName: "order",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPayoutRoutesViaRail = defineLink({
  apiName: "payoutRoutesViaRail",
  one: {
    object: objSellerPayout,
    metadata: {
      apiName: "routedRails",
      displayName: "routedRails",
      pluralDisplayName: "routedRails",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSettlementRail,
    metadata: {
      apiName: "payout",
      displayName: "payout",
      pluralDisplayName: "payout",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorOverseesPhase = defineLink({
  apiName: "governorOverseesPhase",
  one: {
    object: objSettlementGovernor,
    metadata: {
      apiName: "overseenPhases",
      displayName: "overseenPhases",
      pluralDisplayName: "overseenPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSettlementPhase,
    metadata: {
      apiName: "governor",
      displayName: "governor",
      pluralDisplayName: "governor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAdvisorProposesForOrder = defineLink({
  apiName: "advisorProposesForOrder",
  one: {
    object: objSettlementAdvisor,
    metadata: {
      apiName: "proposedOrders",
      displayName: "proposedOrders",
      pluralDisplayName: "proposedOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketplaceOrder,
    metadata: {
      apiName: "advisor",
      displayName: "advisor",
      pluralDisplayName: "advisor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhaseContainsPayout = defineLink({
  apiName: "phaseContainsPayout",
  one: {
    object: objSettlementPhase,
    metadata: {
      apiName: "payouts",
      displayName: "payouts",
      pluralDisplayName: "payouts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSellerPayout,
    metadata: {
      apiName: "phase",
      displayName: "phase",
      pluralDisplayName: "phase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionComputePayoutAllocation = defineCreateObjectAction({
  objectType: objSellerPayout,
  apiName: "compute-payout-allocation",
  displayName: "Compute Payout Allocation",
  description: "Trigger the SettlementAdvisor to compute a payout split for a marketplace order across all sellers.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sellerId: reqStr(),
    payoutAmount: reqDbl(),
    commissionRate: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceSettlementPhase = defineCreateObjectAction({
  objectType: objSettlementPhase,
  apiName: "advance-settlement-phase",
  displayName: "Advance Settlement Phase",
  description: "Request the SettlementGovernor to transition the current settlement phase to the next stage.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReleaseSellerPayout = defineCreateObjectAction({
  objectType: objSellerPayout,
  apiName: "release-seller-payout",
  displayName: "Release Seller Payout",
  description: "Mark a computed payout as released for downstream payment rail execution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sellerId: reqStr(),
    payoutAmount: reqDbl(),
    commissionRate: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterSettlementRail = defineCreateObjectAction({
  objectType: objSettlementRail,
  apiName: "register-settlement-rail",
  displayName: "Register Settlement Rail",
  description: "Register a new settlement rail adapter endpoint for routing payout instructions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    railName: reqStr(),
    endpointUrl: reqStr(),
    isEnabled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateSettlementGovernor = defineCreateObjectAction({
  objectType: objSettlementGovernor,
  apiName: "activate-settlement-governor",
  displayName: "Activate Settlement Governor",
  description: "Enable the SettlementGovernor to begin enforcing settlement invariants on active phases.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    governorVersion: reqStr(),
    lastDecisionAt: reqTs(),
    isEnforcing: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
