import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateMcpManifest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isReachable: {
      displayName: 'IsReachable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastProbedAt: {
      displayName: 'LastProbedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    serverName: {
      displayName: 'ServerName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    serverVersion: {
      displayName: 'ServerVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    toolCount: {
      displayName: 'ToolCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Runs the MCP self-check probe against a server manifest and updates reachability status.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReachable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastProbedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly serverName: ActionParam.PrimitiveType<'string'>;

    readonly serverVersion: ActionParam.PrimitiveType<'string'>;

    readonly toolCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs the MCP self-check probe against a server manifest and updates reachability status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateMcpManifest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateMcpManifest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs the MCP self-check probe against a server manifest and updates reachability status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isReachable]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastProbedAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} serverName
 * @param {ActionParam.PrimitiveType<"string">} serverVersion
 * @param {ActionParam.PrimitiveType<"integer">} toolCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateMcpManifest extends ActionDefinition<validateMcpManifest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateMcpManifest';
    description: 'Runs the MCP self-check probe against a server manifest and updates reachability status.';
    displayName: 'Validate MCP Manifest';
    modifiedEntities: {
      McpServerManifest: {
        created: true;
        modified: false;
      };
    };
    parameters: validateMcpManifest.ParamsDefinition;
    rid: 'ri.action.validate-mcp-manifest';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-mcp-manifest';

    signatures: validateMcpManifest.Signatures;
  };
  apiName: 'validateMcpManifest';
  type: 'action';
  unsanitizedApiName: 'validate-mcp-manifest';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateMcpManifest: validateMcpManifest = {
  apiName: 'validateMcpManifest',
  type: 'action',
  unsanitizedApiName: 'validate-mcp-manifest',
  osdkMetadata: $osdkMetadata,
};
