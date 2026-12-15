import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-chaos-dashboard under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objChaosExperiment = defineObject({
  apiName: "ChaosExperiment",
  displayName: "Chaos Experiment",
  pluralDisplayName: "Chaos Experiments",
  description: "A planned chaos engineering experiment targeting a specific service or infrastructure component.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    experimentName: str(),
    targetService: str(),
    blastRadius: str(),
    status: str(),
    startedAt: ts(),
    endedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFailureInjectionEvent = defineObject({
  apiName: "FailureInjectionEvent",
  displayName: "Failure Injection Event",
  pluralDisplayName: "Failure Injection Events",
  description: "A discrete fault injection event triggered during or outside of a chaos experiment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    faultType: str(),
    injectionTarget: str(),
    severityLevel: int(),
    injectedAt: ts(),
    recoveredAt: ts(),
    isRecovered: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objResilienceMetric = defineObject({
  apiName: "ResilienceMetric",
  displayName: "Resilience Metric",
  pluralDisplayName: "Resilience Metrics",
  description: "A measured metric capturing system behavior during fault conditions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    metricName: str(),
    metricValue: dbl(),
    baselineValue: dbl(),
    deviationPercent: dbl(),
    measuredAt: ts(),
    isWithinThreshold: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objServiceTopologyNode = defineObject({
  apiName: "ServiceTopologyNode",
  displayName: "Service Topology Node",
  pluralDisplayName: "Service Topology Nodes",
  description: "A node in the service dependency graph used to model chaos blast radius.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeName: str(),
    nodeType: str(),
    criticalityTier: int(),
    registeredAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIncidentRecord = defineObject({
  apiName: "IncidentRecord",
  displayName: "Incident Record",
  pluralDisplayName: "Incident Records",
  description: "An incident or degradation event detected during chaos operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    incidentTitle: str(),
    impactDescription: str(),
    detectedAt: ts(),
    resolvedAt: ts(),
    isResolved: bool(),
    severityScore: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExperimentRunLog = defineObject({
  apiName: "ExperimentRunLog",
  displayName: "Experiment Run Log",
  pluralDisplayName: "Experiment Run Logs",
  description: "An individual execution log entry within a chaos experiment run.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    logLevel: str(),
    message: str(),
    emittedAt: ts(),
    isAnomaly: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkExperimentContainsInjection = defineLink({
  apiName: "experimentContainsInjection",
  one: {
    object: objChaosExperiment,
    metadata: {
      apiName: "injectionEvents",
      displayName: "injectionEvents",
      pluralDisplayName: "injectionEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFailureInjectionEvent,
    metadata: {
      apiName: "parentExperiment",
      displayName: "parentExperiment",
      pluralDisplayName: "parentExperiment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInjectionTriggeredMetric = defineLink({
  apiName: "injectionTriggeredMetric",
  one: {
    object: objFailureInjectionEvent,
    metadata: {
      apiName: "measuredMetrics",
      displayName: "measuredMetrics",
      pluralDisplayName: "measuredMetrics",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResilienceMetric,
    metadata: {
      apiName: "triggeringInjection",
      displayName: "triggeringInjection",
      pluralDisplayName: "triggeringInjection",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTopologyNodeAffectedByInjection = defineLink({
  apiName: "topologyNodeAffectedByInjection",
  one: {
    object: objServiceTopologyNode,
    metadata: {
      apiName: "affectedInjections",
      displayName: "affectedInjections",
      pluralDisplayName: "affectedInjections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFailureInjectionEvent,
    metadata: {
      apiName: "affectingNode",
      displayName: "affectingNode",
      pluralDisplayName: "affectingNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkExperimentProducedIncident = defineLink({
  apiName: "experimentProducedIncident",
  one: {
    object: objChaosExperiment,
    metadata: {
      apiName: "incidents",
      displayName: "incidents",
      pluralDisplayName: "incidents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIncidentRecord,
    metadata: {
      apiName: "sourceExperiment",
      displayName: "sourceExperiment",
      pluralDisplayName: "sourceExperiment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkExperimentEmittedLog = defineLink({
  apiName: "experimentEmittedLog",
  one: {
    object: objChaosExperiment,
    metadata: {
      apiName: "runLogs",
      displayName: "runLogs",
      pluralDisplayName: "runLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExperimentRunLog,
    metadata: {
      apiName: "sourceExperiment",
      displayName: "sourceExperiment",
      pluralDisplayName: "sourceExperiment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionStartChaosExperiment = defineCreateObjectAction({
  objectType: objChaosExperiment,
  apiName: "start-chaos-experiment",
  displayName: "Start Chaos Experiment",
  description: "Initiates a chaos experiment by setting status to 'running' and recording the startedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    experimentName: reqStr(),
    targetService: reqStr(),
    blastRadius: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInjectFailureEvent = defineCreateObjectAction({
  objectType: objFailureInjectionEvent,
  apiName: "inject-failure-event",
  displayName: "Inject Failure Event",
  description: "Records a new failure injection event with the specified fault type and target, setting isRecovered to false.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    faultType: reqStr(),
    injectionTarget: reqStr(),
    severityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionMarkMetricWithinThreshold = defineCreateObjectAction({
  objectType: objResilienceMetric,
  apiName: "mark-metric-within-threshold",
  displayName: "Mark Metric Within Threshold",
  description: "Updates a resilience metric to confirm it is within acceptable thresholds after fault recovery.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    metricName: reqStr(),
    metricValue: reqDbl(),
    baselineValue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveIncidentRecord = defineCreateObjectAction({
  objectType: objIncidentRecord,
  apiName: "resolve-incident-record",
  displayName: "Resolve Incident Record",
  description: "Marks an incident as resolved, sets the resolvedAt timestamp, and updates isResolved to true.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    incidentTitle: reqStr(),
    impactDescription: reqStr(),
    detectedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateTopologyNode = defineCreateObjectAction({
  objectType: objServiceTopologyNode,
  apiName: "deactivate-topology-node",
  displayName: "Deactivate Topology Node",
  description: "Sets isActive to false on a service topology node, removing it from the active dependency graph.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeName: reqStr(),
    nodeType: reqStr(),
    criticalityTier: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagAnomalyInLog = defineCreateObjectAction({
  objectType: objExperimentRunLog,
  apiName: "flag-anomaly-in-log",
  displayName: "Flag Anomaly in Run Log",
  description: "Marks an experiment run log entry as anomalous for further investigation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    logLevel: reqStr(),
    message: reqStr(),
    emittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
