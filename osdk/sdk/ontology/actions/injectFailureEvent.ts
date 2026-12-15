import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace injectFailureEvent {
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
    faultType: {
      displayName: 'FaultType';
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
    injectedAt: {
      displayName: 'InjectedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    injectionTarget: {
      displayName: 'InjectionTarget';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isRecovered: {
      displayName: 'IsRecovered';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    recoveredAt: {
      displayName: 'RecoveredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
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
   * Records a new failure injection event with the specified fault type and target, setting isRecovered to false.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly faultType: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly injectedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly injectionTarget: ActionParam.PrimitiveType<'string'>;

    readonly isRecovered?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly recoveredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly severityLevel: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new failure injection event with the specified fault type and target, setting isRecovered to false.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: injectFailureEvent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<injectFailureEvent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a new failure injection event with the specified fault type and target, setting isRecovered to false.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} faultType
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [injectedAt]
 * @param {ActionParam.PrimitiveType<"string">} injectionTarget
 * @param {ActionParam.PrimitiveType<"boolean">} [isRecovered]
 * @param {ActionParam.PrimitiveType<"timestamp">} [recoveredAt]
 * @param {ActionParam.PrimitiveType<"integer">} severityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface injectFailureEvent extends ActionDefinition<injectFailureEvent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'injectFailureEvent';
    description: 'Records a new failure injection event with the specified fault type and target, setting isRecovered to false.';
    displayName: 'Inject Failure Event';
    modifiedEntities: {
      FailureInjectionEvent: {
        created: true;
        modified: false;
      };
    };
    parameters: injectFailureEvent.ParamsDefinition;
    rid: 'ri.action.inject-failure-event';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'inject-failure-event';

    signatures: injectFailureEvent.Signatures;
  };
  apiName: 'injectFailureEvent';
  type: 'action';
  unsanitizedApiName: 'inject-failure-event';
  osdkMetadata: typeof $osdkMetadata;
}

export const injectFailureEvent: injectFailureEvent = {
  apiName: 'injectFailureEvent',
  type: 'action',
  unsanitizedApiName: 'inject-failure-event',
  osdkMetadata: $osdkMetadata,
};
