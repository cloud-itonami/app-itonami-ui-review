import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordVerdict {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    agentLoopIterations: {
      displayName: 'AgentLoopIterations';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    findings: {
      displayName: 'Findings';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    passStatus: {
      displayName: 'PassStatus';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    reviewedAt: {
      displayName: 'ReviewedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    score: {
      displayName: 'Score';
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
    verdictId: {
      displayName: 'VerdictId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Records a verdict produced by the agent loop (src/ui_review/agent_loop.cljc) against a review case.
   */
  export interface Params {
    readonly agentLoopIterations?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly findings?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly passStatus: ActionParam.PrimitiveType<'boolean'>;

    readonly reviewedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly score: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verdictId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a verdict produced by the agent loop (src/ui_review/agent_loop.cljc) against a review case.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordVerdict.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordVerdict.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a verdict produced by the agent loop (src/ui_review/agent_loop.cljc) against a review case.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [agentLoopIterations]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [findings]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} passStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [reviewedAt]
 * @param {ActionParam.PrimitiveType<"double">} score
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} verdictId
 */
export interface recordVerdict extends ActionDefinition<recordVerdict.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordVerdict';
    description: 'Records a verdict produced by the agent loop (src/ui_review/agent_loop.cljc) against a review case.';
    displayName: 'Record Verdict';
    modifiedEntities: {
      ReviewVerdict: {
        created: true;
        modified: false;
      };
    };
    parameters: recordVerdict.ParamsDefinition;
    rid: 'ri.action.record-verdict';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-verdict';

    signatures: recordVerdict.Signatures;
  };
  apiName: 'recordVerdict';
  type: 'action';
  unsanitizedApiName: 'record-verdict';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordVerdict: recordVerdict = {
  apiName: 'recordVerdict',
  type: 'action',
  unsanitizedApiName: 'record-verdict',
  osdkMetadata: $osdkMetadata,
};
