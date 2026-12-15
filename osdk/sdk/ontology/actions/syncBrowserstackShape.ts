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
    lastSyncedAt: {
      displayName: 'LastSyncedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    osVersion: {
      displayName: 'OsVersion';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    shapeId: {
      displayName: 'ShapeId';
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
   * Syncs or updates a BrowserStack shape declaration from compat/browserstack-shape.json.
   */
  export interface Params {
    readonly browserName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deviceType: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOssEligible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastSyncedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly osVersion?: ActionParam.PrimitiveType<'string'> | null;

    readonly shapeId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Syncs or updates a BrowserStack shape declaration from compat/browserstack-shape.json.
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
 * Syncs or updates a BrowserStack shape declaration from compat/browserstack-shape.json.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} browserName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} deviceType
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOssEligible]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSyncedAt]
 * @param {ActionParam.PrimitiveType<"string">} [osVersion]
 * @param {ActionParam.PrimitiveType<"string">} shapeId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface syncBrowserstackShape extends ActionDefinition<syncBrowserstackShape.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'syncBrowserstackShape';
    description: 'Syncs or updates a BrowserStack shape declaration from compat/browserstack-shape.json.';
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
