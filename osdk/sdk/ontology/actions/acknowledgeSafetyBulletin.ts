import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace acknowledgeSafetyBulletin {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bulletinContent: {
      displayName: 'BulletinContent';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    bulletinNumber: {
      displayName: 'BulletinNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    bulletinTitle: {
      displayName: 'BulletinTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    distributionScope: {
      displayName: 'DistributionScope';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    issuedAt: {
      displayName: 'IssuedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    isUrgent: {
      displayName: 'IsUrgent';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
   * Records that a personnel member has acknowledged receipt of an urgent safety bulletin.
   */
  export interface Params {
    readonly bulletinContent: ActionParam.PrimitiveType<'string'>;

    readonly bulletinNumber: ActionParam.PrimitiveType<'string'>;

    readonly bulletinTitle: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly distributionScope?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly isUrgent?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records that a personnel member has acknowledged receipt of an urgent safety bulletin.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: acknowledgeSafetyBulletin.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<acknowledgeSafetyBulletin.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records that a personnel member has acknowledged receipt of an urgent safety bulletin.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bulletinContent
 * @param {ActionParam.PrimitiveType<"string">} bulletinNumber
 * @param {ActionParam.PrimitiveType<"string">} bulletinTitle
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [distributionScope]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [issuedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} [isUrgent]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface acknowledgeSafetyBulletin extends ActionDefinition<acknowledgeSafetyBulletin.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'acknowledgeSafetyBulletin';
    description: 'Records that a personnel member has acknowledged receipt of an urgent safety bulletin.';
    displayName: 'Acknowledge Safety Bulletin';
    modifiedEntities: {
      SafetyBulletin: {
        created: true;
        modified: false;
      };
    };
    parameters: acknowledgeSafetyBulletin.ParamsDefinition;
    rid: 'ri.action.acknowledge-safety-bulletin';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'acknowledge-safety-bulletin';

    signatures: acknowledgeSafetyBulletin.Signatures;
  };
  apiName: 'acknowledgeSafetyBulletin';
  type: 'action';
  unsanitizedApiName: 'acknowledge-safety-bulletin';
  osdkMetadata: typeof $osdkMetadata;
}

export const acknowledgeSafetyBulletin: acknowledgeSafetyBulletin = {
  apiName: 'acknowledgeSafetyBulletin',
  type: 'action',
  unsanitizedApiName: 'acknowledge-safety-bulletin',
  osdkMetadata: $osdkMetadata,
};
