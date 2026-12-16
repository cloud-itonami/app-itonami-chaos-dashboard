import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objChaosExperiment = defineObject({
  apiName: "ChaosExperiment",
  displayName: "Chaos Experiment",
  pluralDisplayName: "Chaos Experiments",
  description: "A planned chaos engineering experiment that defines the scope, targets, and success criteria for a resilience test.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    experimentName: str(),
    targetServiceName: str(),
    blastRadiusPercent: dbl(),
    status: str(),
    startedAt: ts(),
    completedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExperimentRunLog = defineObject({
  apiName: "ExperimentRunLog",
  displayName: "Experiment Run Log",
  pluralDisplayName: "Experiment Run Logs",
  description: "An individual log entry captured during a chaos experiment run, recording events, anomalies, and state transitions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    logTimestamp: ts(),
    logLevel: str(),
    message: str(),
    anomalyFlagged: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFailureInjectionEvent = defineObject({
  apiName: "FailureInjectionEvent",
  displayName: "Failure Injection Event",
  pluralDisplayName: "Failure Injection Events",
  description: "A record of a specific fault or failure injected into the system under test during a chaos experiment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    faultType: str(),
    targetNodeId: str(),
    injectedAt: ts(),
    recoveredAt: ts(),
    durationSeconds: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIncidentRecord = defineObject({
  apiName: "IncidentRecord",
  displayName: "Incident Record",
  pluralDisplayName: "Incident Records",
  description: "An incident detected or triggered during chaos operations, tracked from detection through resolution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    incidentTitle: str(),
    severity: str(),
    detectedAt: ts(),
    resolvedAt: ts(),
    isResolved: bool(),
    rootCauseSummary: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objResilienceMetric = defineObject({
  apiName: "ResilienceMetric",
  displayName: "Resilience Metric",
  pluralDisplayName: "Resilience Metrics",
  description: "A measured metric capturing system resilience characteristics such as error rate, latency, or recovery time.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    metricName: str(),
    metricValue: dbl(),
    thresholdValue: dbl(),
    isWithinThreshold: bool(),
    measuredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objServiceTopologyNode = defineObject({
  apiName: "ServiceTopologyNode",
  displayName: "Service Topology Node",
  pluralDisplayName: "Service Topology Nodes",
  description: "A node in the service dependency graph representing a deployable service, pod, or infrastructure component.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeName: str(),
    nodeType: str(),
    isActive: bool(),
    registeredAt: ts(),
    deactivatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkExperimentRunLogs = defineLink({
  apiName: "experimentRunLogs",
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
      apiName: "parentExperiment",
      displayName: "parentExperiment",
      pluralDisplayName: "parentExperiment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFailureInjectionEvents = defineLink({
  apiName: "failureInjectionEvents",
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

export const linkIncidentRecords = defineLink({
  apiName: "incidentRecords",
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
      apiName: "parentExperiment",
      displayName: "parentExperiment",
      pluralDisplayName: "parentExperiment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkResilienceMetrics = defineLink({
  apiName: "resilienceMetrics",
  one: {
    object: objServiceTopologyNode,
    metadata: {
      apiName: "metrics",
      displayName: "metrics",
      pluralDisplayName: "metrics",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResilienceMetric,
    metadata: {
      apiName: "parentNode",
      displayName: "parentNode",
      pluralDisplayName: "parentNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTargetedTopologyNodes = defineLink({
  apiName: "targetedTopologyNodes",
  one: {
    object: objFailureInjectionEvent,
    metadata: {
      apiName: "targetedNodes",
      displayName: "targetedNodes",
      pluralDisplayName: "targetedNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceTopologyNode,
    metadata: {
      apiName: "injectionEvent",
      displayName: "injectionEvent",
      pluralDisplayName: "injectionEvent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "chaosDashboardToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "chaosDashboardGovernedRecords",
      displayName: "chaosDashboardGovernedRecords",
      pluralDisplayName: "chaosDashboardGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChaosExperiment,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "chaosDashboardToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "chaosDashboardDomainItems",
      displayName: "chaosDashboardDomainItems",
      pluralDisplayName: "chaosDashboardDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChaosExperiment,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionStartChaosExperiment = defineCreateObjectAction({
  objectType: objChaosExperiment,
  apiName: "start-chaos-experiment",
  displayName: "Start Chaos Experiment",
  description: "Initiates a chaos experiment by transitioning its status to active and recording the start timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    experimentName: reqStr(),
    targetServiceName: reqStr(),
    blastRadiusPercent: reqDbl(),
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
  description: "Creates a new failure injection event targeting a specific topology node within an active experiment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    faultType: reqStr(),
    targetNodeId: reqStr(),
    injectedAt: reqTs(),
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
  displayName: "Flag Anomaly in Log",
  description: "Marks an experiment run log entry as anomalous for further investigation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    logTimestamp: reqTs(),
    logLevel: reqStr(),
    message: reqStr(),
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
  description: "Updates a resilience metric to confirm it is within the acceptable threshold bounds.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    metricName: reqStr(),
    metricValue: reqDbl(),
    thresholdValue: reqDbl(),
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
  description: "Marks an incident as resolved, records the resolution timestamp, and captures the root cause summary.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    incidentTitle: reqStr(),
    severity: reqStr(),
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
  description: "Deactivates a service topology node, removing it from the active dependency graph.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeName: reqStr(),
    nodeType: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
