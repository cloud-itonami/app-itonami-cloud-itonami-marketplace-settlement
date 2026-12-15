import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace computePayoutAllocation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    commissionRate: {
      displayName: 'CommissionRate';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    computedAt: {
      displayName: 'ComputedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isReleased: {
      displayName: 'IsReleased';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    payoutAmount: {
      displayName: 'PayoutAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    sellerId: {
      displayName: 'SellerId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Trigger the SettlementAdvisor to compute a payout split for a marketplace order across all sellers.
   */
  export interface Params {
    readonly commissionRate: ActionParam.PrimitiveType<'double'>;

    readonly computedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReleased?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly payoutAmount: ActionParam.PrimitiveType<'double'>;

    readonly sellerId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger the SettlementAdvisor to compute a payout split for a marketplace order across all sellers.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: computePayoutAllocation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<computePayoutAllocation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Trigger the SettlementAdvisor to compute a payout split for a marketplace order across all sellers.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} commissionRate
 * @param {ActionParam.PrimitiveType<"timestamp">} [computedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isReleased]
 * @param {ActionParam.PrimitiveType<"double">} payoutAmount
 * @param {ActionParam.PrimitiveType<"string">} sellerId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computePayoutAllocation extends ActionDefinition<computePayoutAllocation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computePayoutAllocation';
    description: 'Trigger the SettlementAdvisor to compute a payout split for a marketplace order across all sellers.';
    displayName: 'Compute Payout Allocation';
    modifiedEntities: {
      SellerPayout: {
        created: true;
        modified: false;
      };
    };
    parameters: computePayoutAllocation.ParamsDefinition;
    rid: 'ri.action.compute-payout-allocation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compute-payout-allocation';

    signatures: computePayoutAllocation.Signatures;
  };
  apiName: 'computePayoutAllocation';
  type: 'action';
  unsanitizedApiName: 'compute-payout-allocation';
  osdkMetadata: typeof $osdkMetadata;
}

export const computePayoutAllocation: computePayoutAllocation = {
  apiName: 'computePayoutAllocation',
  type: 'action',
  unsanitizedApiName: 'compute-payout-allocation',
  osdkMetadata: $osdkMetadata,
};
