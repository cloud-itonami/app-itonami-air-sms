export const REPO_FULL_NAME = "cloud-itonami/app-itonami-air-sms" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-air-sms-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.airsms" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiAirSms" as const;
export const ONTOLOGY_DISPLAY_NAME = "Airline Safety Management Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for airline safety management covering safety reports, hazard registers, IOSA findings, regulatory notifications, occurrence reports, safety bulletins, dangerous goods screening, and security" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/air-sms-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SafetyReport": "entityId",
  "HazardRegisterEntry": "entityId",
  "IosaFinding": "entityId",
  "RegulatoryNotification": "entityId",
  "OccurrenceReport": "entityId",
  "SafetyBulletin": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-safety-report": {
    "objectType": "SafetyReport",
    "primaryKey": "entityId"
  },
  "assess-hazard-risk": {
    "objectType": "HazardRegisterEntry",
    "primaryKey": "entityId"
  },
  "close-iosa-finding": {
    "objectType": "IosaFinding",
    "primaryKey": "entityId"
  },
  "file-regulatory-notification": {
    "objectType": "RegulatoryNotification",
    "primaryKey": "entityId"
  },
  "acknowledge-safety-bulletin": {
    "objectType": "SafetyBulletin",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
