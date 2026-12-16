import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace syncBrowserstackShape {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    browserName: {
      displayName: 'BrowserName';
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
    deviceType: {
      displayName: 'DeviceType';
      multiplicity: false;
      nullable: false;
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
    isOssEligible: {
      displayName: 'IsOssEligible';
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
    viewportHeight: {
      displayName: 'ViewportHeight';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    viewportWidth: {
      displayName: 'ViewportWidth';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Synchronizes a browser/device shape declaration against the BrowserStack OSS eligibility matrix.
   */
  export interface Params {
    readonly browserName: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deviceType: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOssEligible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly viewportHeight?: ActionParam.PrimitiveType<'integer'> | null;

    readonly viewportWidth: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Synchronizes a browser/device shape declaration against the BrowserStack OSS eligibility matrix.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: syncBrowserstackShape.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<syncBrowserstackShape.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Synchronizes a browser/device shape declaration against the BrowserStack OSS eligibility matrix.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} browserName
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} deviceType
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOssEligible]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [viewportHeight]
 * @param {ActionParam.PrimitiveType<"integer">} viewportWidth
 */
export interface syncBrowserstackShape extends ActionDefinition<syncBrowserstackShape.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'syncBrowserstackShape';
    description: 'Synchronizes a browser/device shape declaration against the BrowserStack OSS eligibility matrix.';
    displayName: 'Sync BrowserStack Shape';
    modifiedEntities: {
      BrowserStackShape: {
        created: true;
        modified: false;
      };
    };
    parameters: syncBrowserstackShape.ParamsDefinition;
    rid: 'ri.action.sync-browserstack-shape';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sync-browserstack-shape';

    signatures: syncBrowserstackShape.Signatures;
  };
  apiName: 'syncBrowserstackShape';
  type: 'action';
  unsanitizedApiName: 'sync-browserstack-shape';
  osdkMetadata: typeof $osdkMetadata;
}

export const syncBrowserstackShape: syncBrowserstackShape = {
  apiName: 'syncBrowserstackShape',
  type: 'action',
  unsanitizedApiName: 'sync-browserstack-shape',
  osdkMetadata: $osdkMetadata,
};
