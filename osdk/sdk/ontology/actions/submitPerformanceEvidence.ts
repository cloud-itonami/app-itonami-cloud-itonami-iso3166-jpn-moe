import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitPerformanceEvidence {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    certificationLevel: {
      displayName: 'CertificationLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    metricValue: {
      displayName: 'MetricValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    performanceMetric: {
      displayName: 'PerformanceMetric';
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
    verifiedAt: {
      displayName: 'VerifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    verifiedBy: {
      displayName: 'VerifiedBy';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Submits environmental performance metrics and certification evidence for comprehensive-evaluation contract bids.
   */
  export interface Params {
    readonly certificationLevel: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly metricValue: ActionParam.PrimitiveType<'double'>;

    readonly performanceMetric: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly verifiedBy?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submits environmental performance metrics and certification evidence for comprehensive-evaluation contract bids.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitPerformanceEvidence.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitPerformanceEvidence.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submits environmental performance metrics and certification evidence for comprehensive-evaluation contract bids.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} certificationLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} metricValue
 * @param {ActionParam.PrimitiveType<"string">} performanceMetric
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} [verifiedAt]
 * @param {ActionParam.PrimitiveType<"string">} [verifiedBy]
 */
export interface submitPerformanceEvidence extends ActionDefinition<submitPerformanceEvidence.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitPerformanceEvidence';
    description: 'Submits environmental performance metrics and certification evidence for comprehensive-evaluation contract bids.';
    displayName: 'Submit Performance Evidence';
    modifiedEntities: {
      EnvironmentalPerformanceRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: submitPerformanceEvidence.ParamsDefinition;
    rid: 'ri.action.submit-performance-evidence';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-performance-evidence';

    signatures: submitPerformanceEvidence.Signatures;
  };
  apiName: 'submitPerformanceEvidence';
  type: 'action';
  unsanitizedApiName: 'submit-performance-evidence';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitPerformanceEvidence: submitPerformanceEvidence = {
  apiName: 'submitPerformanceEvidence',
  type: 'action',
  unsanitizedApiName: 'submit-performance-evidence',
  osdkMetadata: $osdkMetadata,
};
