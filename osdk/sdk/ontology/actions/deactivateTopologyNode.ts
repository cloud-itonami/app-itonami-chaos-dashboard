import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deactivateTopologyNode {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    criticalityTier: {
      displayName: 'CriticalityTier';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    nodeName: {
      displayName: 'NodeName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    nodeType: {
      displayName: 'NodeType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registeredAt: {
      displayName: 'RegisteredAt';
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
   * Sets isActive to false on a service topology node, removing it from the active dependency graph.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly criticalityTier: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly nodeName: ActionParam.PrimitiveType<'string'>;

    readonly nodeType: ActionParam.PrimitiveType<'string'>;

    readonly registeredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets isActive to false on a service topology node, removing it from the active dependency graph.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deactivateTopologyNode.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deactivateTopologyNode.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets isActive to false on a service topology node, removing it from the active dependency graph.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} criticalityTier
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} nodeName
 * @param {ActionParam.PrimitiveType<"string">} nodeType
 * @param {ActionParam.PrimitiveType<"timestamp">} [registeredAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deactivateTopologyNode extends ActionDefinition<deactivateTopologyNode.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deactivateTopologyNode';
    description: 'Sets isActive to false on a service topology node, removing it from the active dependency graph.';
    displayName: 'Deactivate Topology Node';
    modifiedEntities: {
      ServiceTopologyNode: {
        created: true;
        modified: false;
      };
    };
    parameters: deactivateTopologyNode.ParamsDefinition;
    rid: 'ri.action.deactivate-topology-node';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deactivate-topology-node';

    signatures: deactivateTopologyNode.Signatures;
  };
  apiName: 'deactivateTopologyNode';
  type: 'action';
  unsanitizedApiName: 'deactivate-topology-node';
  osdkMetadata: typeof $osdkMetadata;
}

export const deactivateTopologyNode: deactivateTopologyNode = {
  apiName: 'deactivateTopologyNode',
  type: 'action',
  unsanitizedApiName: 'deactivate-topology-node',
  osdkMetadata: $osdkMetadata,
};
