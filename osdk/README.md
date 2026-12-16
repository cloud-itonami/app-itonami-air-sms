<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-air-sms — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-air-sms-v1`
- **Display Name**: Airline Safety Management
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `airSmsToRepositoryAnchor` -> `gov.RepositoryAnchor`, `airSmsToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `SafetyReport` (PK: `entityId`) — A voluntary or mandatory safety report filed by aviation personnel describing an event, near-miss, or condition requiring investigation.
- `HazardRegisterEntry` (PK: `entityId`) — An entry in the organisation's hazard register documenting an identified hazard and its assessed risk level.
- `IosaFinding` (PK: `entityId`) — A finding raised during an IATA Operational Safety Audit (IOSA) requiring corrective action and closure tracking.
- `RegulatoryNotification` (PK: `entityId`) — A formal notification filed with an aviation regulatory authority regarding a safety event, IOSA finding, or compliance matter.
- `OccurrenceReport` (PK: `entityId`) — A report documenting an aviation occurrence (accident, serious incident, or incident) as defined by ICAO Annex 13.
- `SafetyBulletin` (PK: `entityId`) — An internal or industry-wide safety bulletin issued to disseminate safety information, lessons learned, or urgent safety alerts to all personnel.
