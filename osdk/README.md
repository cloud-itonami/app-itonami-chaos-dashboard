<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-chaos-dashboard — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-chaos-dashboard-v1`
- **Display Name**: Chaos Dashboard Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `chaosDashboardToRepositoryAnchor` -> `gov.RepositoryAnchor`, `chaosDashboardToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 0 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ChaosExperiment` (PK: `entityId`) — A planned chaos engineering experiment that defines the scope, targets, and success criteria for a resilience test.
- `ExperimentRunLog` (PK: `entityId`) — An individual log entry captured during a chaos experiment run, recording events, anomalies, and state transitions.
- `FailureInjectionEvent` (PK: `entityId`) — A record of a specific fault or failure injected into the system under test during a chaos experiment.
- `IncidentRecord` (PK: `entityId`) — An incident detected or triggered during chaos operations, tracked from detection through resolution.
- `ResilienceMetric` (PK: `entityId`) — A measured metric capturing system resilience characteristics such as error rate, latency, or recovery time.
- `ServiceTopologyNode` (PK: `entityId`) — A node in the service dependency graph representing a deployable service, pod, or infrastructure component.
