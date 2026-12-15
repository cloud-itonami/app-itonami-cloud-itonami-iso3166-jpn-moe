import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerDesignatedItem {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    conformityRequired: {
      displayName: 'ConformityRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    itemCategory: {
      displayName: 'ItemCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    itemCode: {
      displayName: 'ItemCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    judgmentCriteriaVersion: {
      displayName: 'JudgmentCriteriaVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Registers a new designated procurement item and links it to the applicable judgment criteria version.
   */
  export interface Params {
    readonly conformityRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly itemCategory: ActionParam.PrimitiveType<'string'>;

    readonly itemCode: ActionParam.PrimitiveType<'string'>;

    readonly judgmentCriteriaVersion: ActionParam.PrimitiveType<'string'>;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new designated procurement item and links it to the applicable judgment criteria version.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerDesignatedItem.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerDesignatedItem.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new designated procurement item and links it to the applicable judgment criteria version.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [conformityRequired]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} itemCategory
 * @param {ActionParam.PrimitiveType<"string">} itemCode
 * @param {ActionParam.PrimitiveType<"string">} judgmentCriteriaVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerDesignatedItem extends ActionDefinition<registerDesignatedItem.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerDesignatedItem';
    description: 'Registers a new designated procurement item and links it to the applicable judgment criteria version.';
    displayName: 'Register Designated Item';
    modifiedEntities: {
      DesignatedProcurementItem: {
        created: true;
        modified: false;
      };
    };
    parameters: registerDesignatedItem.ParamsDefinition;
    rid: 'ri.action.register-designated-item';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-designated-item';

    signatures: registerDesignatedItem.Signatures;
  };
  apiName: 'registerDesignatedItem';
  type: 'action';
  unsanitizedApiName: 'register-designated-item';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerDesignatedItem: registerDesignatedItem = {
  apiName: 'registerDesignatedItem',
  type: 'action',
  unsanitizedApiName: 'register-designated-item',
  osdkMetadata: $osdkMetadata,
};
