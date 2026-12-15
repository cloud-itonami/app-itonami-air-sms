import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assessHazardRisk {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    hazardCode: {
      displayName: 'HazardCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hazardDescription: {
      displayName: 'HazardDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastAssessedAt: {
      displayName: 'LastAssessedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    riskScore: {
      displayName: 'RiskScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Recalculates the riskScore and updates lastAssessedAt for a hazard register entry.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hazardCode: ActionParam.PrimitiveType<'string'>;

    readonly hazardDescription: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastAssessedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly riskScore: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Recalculates the riskScore and updates lastAssessedAt for a hazard register entry.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assessHazardRisk.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assessHazardRisk.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Recalculates the riskScore and updates lastAssessedAt for a hazard register entry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} hazardCode
 * @param {ActionParam.PrimitiveType<"string">} hazardDescription
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastAssessedAt]
 * @param {ActionParam.PrimitiveType<"double">} riskScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assessHazardRisk extends ActionDefinition<assessHazardRisk.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assessHazardRisk';
    description: 'Recalculates the riskScore and updates lastAssessedAt for a hazard register entry.';
    displayName: 'Assess Hazard Risk';
    modifiedEntities: {
      HazardRegisterEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: assessHazardRisk.ParamsDefinition;
    rid: 'ri.action.assess-hazard-risk';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assess-hazard-risk';

    signatures: assessHazardRisk.Signatures;
  };
  apiName: 'assessHazardRisk';
  type: 'action';
  unsanitizedApiName: 'assess-hazard-risk';
  osdkMetadata: typeof $osdkMetadata;
}

export const assessHazardRisk: assessHazardRisk = {
  apiName: 'assessHazardRisk',
  type: 'action',
  unsanitizedApiName: 'assess-hazard-risk',
  osdkMetadata: $osdkMetadata,
};
