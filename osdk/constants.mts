export const REPO_FULL_NAME = "cloud-itonami/app-itonami-chaos-dashboard" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-chaos-dashboard-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.chaosdashboardobservability" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiChaosDashboard" as const;
export const ONTOLOGY_DISPLAY_NAME = "Chaos Dashboard Observability Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking chaos engineering experiments, failure injection events, and system resilience metrics within the Itonami chaos dashboard platform." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/chaos-dashboard-observability-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ChaosExperiment": "entityId",
  "FailureInjectionEvent": "entityId",
  "ResilienceMetric": "entityId",
  "ServiceTopologyNode": "entityId",
  "IncidentRecord": "entityId",
  "ExperimentRunLog": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "start-chaos-experiment": {
    "objectType": "ChaosExperiment",
    "primaryKey": "entityId"
  },
  "inject-failure-event": {
    "objectType": "FailureInjectionEvent",
    "primaryKey": "entityId"
  },
  "mark-metric-within-threshold": {
    "objectType": "ResilienceMetric",
    "primaryKey": "entityId"
  },
  "resolve-incident-record": {
    "objectType": "IncidentRecord",
    "primaryKey": "entityId"
  },
  "deactivate-topology-node": {
    "objectType": "ServiceTopologyNode",
    "primaryKey": "entityId"
  },
  "flag-anomaly-in-log": {
    "objectType": "ExperimentRunLog",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
