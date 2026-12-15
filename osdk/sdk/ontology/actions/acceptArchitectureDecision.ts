import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace acceptArchitectureDecision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adrId: {
      displayName: 'AdrId';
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
    decisionDate: {
      displayName: 'DecisionDate';
      multiplicity: false;
      nullable: true;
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
    isSuperseded: {
      displayName: 'IsSuperseded';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    rationale: {
      displayName: 'Rationale';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    title: {
      displayName: 'Title';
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
   * Marks an ADR as accepted and records the decision date.
   */
  export interface Params {
    readonly adrId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSuperseded?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly rationale?: ActionParam.PrimitiveType<'string'> | null;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks an ADR as accepted and records the decision date.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: acceptArchitectureDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<acceptArchitectureDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks an ADR as accepted and records the decision date.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} adrId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [decisionDate]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSuperseded]
 * @param {ActionParam.PrimitiveType<"string">} [rationale]
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface acceptArchitectureDecision extends ActionDefinition<acceptArchitectureDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'acceptArchitectureDecision';
    description: 'Marks an ADR as accepted and records the decision date.';
    displayName: 'Accept Architecture Decision';
    modifiedEntities: {
      ArchitectureDecision: {
        created: true;
        modified: false;
      };
    };
    parameters: acceptArchitectureDecision.ParamsDefinition;
    rid: 'ri.action.accept-architecture-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'accept-architecture-decision';

    signatures: acceptArchitectureDecision.Signatures;
  };
  apiName: 'acceptArchitectureDecision';
  type: 'action';
  unsanitizedApiName: 'accept-architecture-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const acceptArchitectureDecision: acceptArchitectureDecision = {
  apiName: 'acceptArchitectureDecision',
  type: 'action',
  unsanitizedApiName: 'accept-architecture-decision',
  osdkMetadata: $osdkMetadata,
};
