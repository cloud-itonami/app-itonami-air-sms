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

export const objSafetyReport = defineObject({
  apiName: "SafetyReport",
  displayName: "Safety Report",
  pluralDisplayName: "Safety Reports",
  description: "A voluntary or mandatory safety report filed by aviation personnel describing an event, near-miss, or condition requiring investigation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportTitle: str(),
    reportBody: str(),
    reporterId: str(),
    submittedAt: ts(),
    isMandatory: bool(),
    riskScore: dbl(),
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

export const objHazardRegisterEntry = defineObject({
  apiName: "HazardRegisterEntry",
  displayName: "Hazard Register Entry",
  pluralDisplayName: "Hazard Register Entrys",
  description: "An entry in the organisation's hazard register documenting an identified hazard and its assessed risk level.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    hazardDescription: str(),
    hazardCategory: str(),
    likelihood: int(),
    severity: int(),
    riskLevel: str(),
    lastAssessedAt: ts(),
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

export const objIosaFinding = defineObject({
  apiName: "IosaFinding",
  displayName: "IOSA Finding",
  pluralDisplayName: "IOSA Findings",
  description: "A finding raised during an IATA Operational Safety Audit (IOSA) requiring corrective action and closure tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    findingCode: str(),
    findingDescription: str(),
    auditDate: ts(),
    correctiveActionPlan: str(),
    isClosed: bool(),
    closedAt: ts(),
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

export const objRegulatoryNotification = defineObject({
  apiName: "RegulatoryNotification",
  displayName: "Regulatory Notification",
  pluralDisplayName: "Regulatory Notifications",
  description: "A formal notification filed with an aviation regulatory authority regarding a safety event, IOSA finding, or compliance matter.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    authorityName: str(),
    notificationType: str(),
    filedAt: ts(),
    acknowledgementReceived: bool(),
    acknowledgementRef: str(),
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

export const objOccurrenceReport = defineObject({
  apiName: "OccurrenceReport",
  displayName: "Occurrence Report",
  pluralDisplayName: "Occurrence Reports",
  description: "A report documenting an aviation occurrence (accident, serious incident, or incident) as defined by ICAO Annex 13.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    occurrenceType: str(),
    occurrenceDate: ts(),
    aircraftRegistration: str(),
    locationDescription: str(),
    casualtyCount: int(),
    investigationStatus: str(),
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

export const objSafetyBulletin = defineObject({
  apiName: "SafetyBulletin",
  displayName: "Safety Bulletin",
  pluralDisplayName: "Safety Bulletins",
  description: "An internal or industry-wide safety bulletin issued to disseminate safety information, lessons learned, or urgent safety alerts to all personnel.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bulletinNumber: str(),
    bulletinTitle: str(),
    bulletinContent: str(),
    issuedAt: ts(),
    isUrgent: bool(),
    distributionScope: str(),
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

export const linkHazardRegisterEntryHasSafetyReport = defineLink({
  apiName: "hazardRegisterEntryHasSafetyReport",
  one: {
    object: objHazardRegisterEntry,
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
      apiName: "hazardRegisterEntry",
      displayName: "hazardRegisterEntry",
      pluralDisplayName: "hazardRegisterEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIosaFindingTriggersRegulatoryNotification = defineLink({
  apiName: "iosaFindingTriggersRegulatoryNotification",
  one: {
    object: objIosaFinding,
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
      apiName: "iosaFinding",
      displayName: "iosaFinding",
      pluralDisplayName: "iosaFinding",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOccurrenceReportGeneratesSafetyReport = defineLink({
  apiName: "occurrenceReportGeneratesSafetyReport",
  one: {
    object: objOccurrenceReport,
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
      apiName: "occurrenceReport",
      displayName: "occurrenceReport",
      pluralDisplayName: "occurrenceReport",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSafetyBulletinReferencesHazardRegisterEntry = defineLink({
  apiName: "safetyBulletinReferencesHazardRegisterEntry",
  one: {
    object: objSafetyBulletin,
    metadata: {
      apiName: "hazardRegisterEntries",
      displayName: "hazardRegisterEntries",
      pluralDisplayName: "hazardRegisterEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHazardRegisterEntry,
    metadata: {
      apiName: "safetyBulletin",
      displayName: "safetyBulletin",
      pluralDisplayName: "safetyBulletin",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegulatoryNotificationAcknowledgesOccurrenceRepo = defineLink({
  apiName: "regulatoryNotificationAcknowledgesOccurrenceRepo",
  one: {
    object: objRegulatoryNotification,
    metadata: {
      apiName: "occurrenceReports",
      displayName: "occurrenceReports",
      pluralDisplayName: "occurrenceReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOccurrenceReport,
    metadata: {
      apiName: "regulatoryNotification",
      displayName: "regulatoryNotification",
      pluralDisplayName: "regulatoryNotification",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "airSmsToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "airSmsGovernedRecords",
      displayName: "airSmsGovernedRecords",
      pluralDisplayName: "airSmsGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyReport,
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
  apiName: "airSmsToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "airSmsDomainItems",
      displayName: "airSmsDomainItems",
      pluralDisplayName: "airSmsDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyReport,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionSubmitSafetyReport = defineCreateObjectAction({
  objectType: objSafetyReport,
  apiName: "submit-safety-report",
  displayName: "Submit Safety Report",
  description: "Creates a new safety report record, validates required fields, and assigns an initial risk score based on reporter input.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportTitle: reqStr(),
    reportBody: reqStr(),
    reporterId: reqStr(),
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
  description: "Updates the likelihood and severity scores on a hazard register entry and recomputes the composite risk level.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    hazardDescription: reqStr(),
    hazardCategory: reqStr(),
    likelihood: reqInt(),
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
  description: "Marks an IOSA finding as closed, records the closure timestamp, and requires verification evidence.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    findingCode: reqStr(),
    findingDescription: reqStr(),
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
  description: "Creates a new regulatory notification linked to an IOSA finding or occurrence report and records the filing timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    authorityName: reqStr(),
    notificationType: reqStr(),
    filedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitSafetyReport2 = defineCreateObjectAction({
  objectType: objSafetyReport,
  apiName: "submit-safety-report-2",
  displayName: "Submit Safety Report",
  description: "Creates a new safety report record, validates required fields, and assigns an initial risk score based on reporter input.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportTitle: reqStr(),
    reportBody: reqStr(),
    reporterId: reqStr(),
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
  description: "Records that a personnel member has acknowledged receipt of an urgent safety bulletin.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bulletinNumber: reqStr(),
    bulletinTitle: reqStr(),
    bulletinContent: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
