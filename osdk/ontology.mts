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
  description: "Common governed interface for cloud-itonami/app-itonami-air-sms under ADR-2608130100 and ADR-0093.",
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

export const objSafetyReport = defineObject({
  apiName: "SafetyReport",
  displayName: "Safety Report",
  pluralDisplayName: "Safety Reports",
  description: "A submitted safety report capturing an observed or reported safety event within the airline's SMS programme.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportTitle: str(),
    reportBody: str(),
    submittedAt: ts(),
    severityLevel: int(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHazardRegisterEntry = defineObject({
  apiName: "HazardRegisterEntry",
  displayName: "Hazard Register Entry",
  pluralDisplayName: "Hazard Register Entrys",
  description: "An entry in the airline's hazard register documenting identified hazards and their risk profiles.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    hazardCode: str(),
    hazardDescription: str(),
    riskScore: dbl(),
    lastAssessedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIosaFinding = defineObject({
  apiName: "IosaFinding",
  displayName: "IOSA Finding",
  pluralDisplayName: "IOSA Findings",
  description: "An audit finding recorded under the IATA Operational Safety Audit (IOSA) programme.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    findingCode: str(),
    findingDetail: str(),
    auditDate: ts(),
    correctiveActionDue: ts(),
    isClosed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryNotification = defineObject({
  apiName: "RegulatoryNotification",
  displayName: "Regulatory Notification",
  pluralDisplayName: "Regulatory Notifications",
  description: "A formal notification filed with an aviation regulatory authority regarding a safety occurrence or compliance matter.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    authorityCode: str(),
    notificationSubject: str(),
    filedAt: ts(),
    acknowledgementReceived: bool(),
    referenceNumber: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOccurrenceReport = defineObject({
  apiName: "OccurrenceReport",
  displayName: "Occurrence Report",
  pluralDisplayName: "Occurrence Reports",
  description: "A mandatory occurrence report filed under ICAO Annex 13 or equivalent national requirements for aviation occurrences.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    occurrenceType: str(),
    occurrenceSummary: str(),
    occurredAt: ts(),
    aircraftRegistration: str(),
    isMandatory: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyBulletin = defineObject({
  apiName: "SafetyBulletin",
  displayName: "Safety Bulletin",
  pluralDisplayName: "Safety Bulletins",
  description: "An internal or industry safety bulletin disseminated to operational personnel regarding emerging risks or best practices.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bulletinNumber: str(),
    bulletinContent: str(),
    issuedAt: ts(),
    distributionScope: str(),
    isAcknowledged: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHazardReportedIn = defineLink({
  apiName: "hazardReportedIn",
  one: {
    object: objSafetyReport,
    metadata: {
      apiName: "hazardEntries",
      displayName: "hazardEntries",
      pluralDisplayName: "hazardEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHazardRegisterEntry,
    metadata: {
      apiName: "safetyReports",
      displayName: "safetyReports",
      pluralDisplayName: "safetyReports",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIosaFindingTriggered = defineLink({
  apiName: "iosaFindingTriggered",
  one: {
    object: objIosaFinding,
    metadata: {
      apiName: "safetyReports",
      displayName: "safetyReports",
      pluralDisplayName: "safetyReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyReport,
    metadata: {
      apiName: "iosaFindings",
      displayName: "iosaFindings",
      pluralDisplayName: "iosaFindings",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOccurrenceFiledTo = defineLink({
  apiName: "occurrenceFiledTo",
  one: {
    object: objOccurrenceReport,
    metadata: {
      apiName: "regulatoryNotifications",
      displayName: "regulatoryNotifications",
      pluralDisplayName: "regulatoryNotifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryNotification,
    metadata: {
      apiName: "occurrenceReports",
      displayName: "occurrenceReports",
      pluralDisplayName: "occurrenceReports",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBulletinAddresses = defineLink({
  apiName: "bulletinAddresses",
  one: {
    object: objSafetyBulletin,
    metadata: {
      apiName: "hazardEntries",
      displayName: "hazardEntries",
      pluralDisplayName: "hazardEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHazardRegisterEntry,
    metadata: {
      apiName: "safetyBulletins",
      displayName: "safetyBulletins",
      pluralDisplayName: "safetyBulletins",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkNotificationReferences = defineLink({
  apiName: "notificationReferences",
  one: {
    object: objRegulatoryNotification,
    metadata: {
      apiName: "iosaFindings",
      displayName: "iosaFindings",
      pluralDisplayName: "iosaFindings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIosaFinding,
    metadata: {
      apiName: "regulatoryNotifications",
      displayName: "regulatoryNotifications",
      pluralDisplayName: "regulatoryNotifications",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitSafetyReport = defineCreateObjectAction({
  objectType: objSafetyReport,
  apiName: "submit-safety-report",
  displayName: "Submit Safety Report",
  description: "Creates a new safety report record and sets the submittedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportTitle: reqStr(),
    reportBody: reqStr(),
    submittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssessHazardRisk = defineCreateObjectAction({
  objectType: objHazardRegisterEntry,
  apiName: "assess-hazard-risk",
  displayName: "Assess Hazard Risk",
  description: "Recalculates the riskScore and updates lastAssessedAt for a hazard register entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    hazardCode: reqStr(),
    hazardDescription: reqStr(),
    riskScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseIosaFinding = defineCreateObjectAction({
  objectType: objIosaFinding,
  apiName: "close-iosa-finding",
  displayName: "Close IOSA Finding",
  description: "Marks an IOSA finding as closed after corrective action verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    findingCode: reqStr(),
    findingDetail: reqStr(),
    auditDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileRegulatoryNotification = defineCreateObjectAction({
  objectType: objRegulatoryNotification,
  apiName: "file-regulatory-notification",
  displayName: "File Regulatory Notification",
  description: "Creates a new regulatory notification and records the filing timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    authorityCode: reqStr(),
    notificationSubject: reqStr(),
    filedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAcknowledgeSafetyBulletin = defineCreateObjectAction({
  objectType: objSafetyBulletin,
  apiName: "acknowledge-safety-bulletin",
  displayName: "Acknowledge Safety Bulletin",
  description: "Records personnel acknowledgement of a safety bulletin distribution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bulletinNumber: reqStr(),
    bulletinContent: reqStr(),
    issuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
