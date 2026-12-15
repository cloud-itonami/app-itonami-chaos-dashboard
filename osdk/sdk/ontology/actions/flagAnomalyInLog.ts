import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagAnomalyInLog {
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
    emittedAt: {
      displayName: 'EmittedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isAnomaly: {
      displayName: 'IsAnomaly';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    logLevel: {
      displayName: 'LogLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    message: {
      displayName: 'Message';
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
   * Marks an experiment run log entry as anomalous for further investigation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly emittedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAnomaly?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly logLevel: ActionParam.PrimitiveType<'string'>;

    readonly message: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks an experiment run log entry as anomalous for further investigation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagAnomalyInLog.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagAnomalyInLog.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks an experiment run log entry as anomalous for further investigation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} emittedAt
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAnomaly]
 * @param {ActionParam.PrimitiveType<"string">} logLevel
 * @param {ActionParam.PrimitiveType<"string">} message
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagAnomalyInLog extends ActionDefinition<flagAnomalyInLog.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagAnomalyInLog';
    description: 'Marks an experiment run log entry as anomalous for further investigation.';
    displayName: 'Flag Anomaly in Run Log';
    modifiedEntities: {
      ExperimentRunLog: {
        created: true;
        modified: false;
      };
    };
    parameters: flagAnomalyInLog.ParamsDefinition;
    rid: 'ri.action.flag-anomaly-in-log';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-anomaly-in-log';

    signatures: flagAnomalyInLog.Signatures;
  };
  apiName: 'flagAnomalyInLog';
  type: 'action';
  unsanitizedApiName: 'flag-anomaly-in-log';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagAnomalyInLog: flagAnomalyInLog = {
  apiName: 'flagAnomalyInLog',
  type: 'action',
  unsanitizedApiName: 'flag-anomaly-in-log',
  osdkMetadata: $osdkMetadata,
};
