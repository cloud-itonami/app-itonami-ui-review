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
    isSelfCheckPassing: {
      displayName: 'IsSelfCheckPassing';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastValidatedAt: {
      displayName: 'LastValidatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    manifestId: {
      displayName: 'ManifestId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    protocolVersion: {
      displayName: 'ProtocolVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    serverName: {
      displayName: 'ServerName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    toolCount: {
      displayName: 'ToolCount';
      multiplicity: false;
      nullable: true;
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
   * Runs mcp_selfcheck.cljc to validate the MCP server manifest and updates the self-check status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSelfCheckPassing?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastValidatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly manifestId: ActionParam.PrimitiveType<'string'>;

    readonly protocolVersion: ActionParam.PrimitiveType<'string'>;

    readonly serverName: ActionParam.PrimitiveType<'string'>;

    readonly toolCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs mcp_selfcheck.cljc to validate the MCP server manifest and updates the self-check status.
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
 * Runs mcp_selfcheck.cljc to validate the MCP server manifest and updates the self-check status.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isSelfCheckPassing]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastValidatedAt]
 * @param {ActionParam.PrimitiveType<"string">} manifestId
 * @param {ActionParam.PrimitiveType<"string">} protocolVersion
 * @param {ActionParam.PrimitiveType<"string">} serverName
 * @param {ActionParam.PrimitiveType<"integer">} [toolCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateMcpManifest extends ActionDefinition<validateMcpManifest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateMcpManifest';
    description: 'Runs mcp_selfcheck.cljc to validate the MCP server manifest and updates the self-check status.';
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
