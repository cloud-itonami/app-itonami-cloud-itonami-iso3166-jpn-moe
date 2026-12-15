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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-jpn-moe under ADR-2608130100 and ADR-0093.",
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

export const objDesignatedProcurementItem = defineObject({
  apiName: "DesignatedProcurementItem",
  displayName: "Designated Procurement Item (指定商品)",
  pluralDisplayName: "Designated Procurement Item (指定商品)s",
  description: "An item category designated under the Green Purchasing Law (グリーン購入法) requiring environmental conformity to MOE judgment criteria.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    itemCode: str(),
    itemCategory: str(),
    judgmentCriteriaVersion: str(),
    conformityRequired: bool(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCompliancePhase = defineObject({
  apiName: "CompliancePhase",
  displayName: "Compliance Phase (適合段階)",
  pluralDisplayName: "Compliance Phase (適合段階)s",
  description: "A discrete phase in the green procurement compliance workflow, from initial assessment through certification and ongoing monitoring.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    phaseOrder: int(),
    estimatedDurationDays: int(),
    isCompleted: bool(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementEntity = defineObject({
  apiName: "ProcurementEntity",
  displayName: "Procurement Entity (調達主体)",
  pluralDisplayName: "Procurement Entity (調達主体)s",
  description: "A government or public-sector entity subject to green procurement obligations under MOE regulations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entityName: str(),
    entityType: str(),
    iso3166Code: str(),
    annualProcurementBudget: dbl(),
    registrationDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEnvironmentalPerformanceRecord = defineObject({
  apiName: "EnvironmentalPerformanceRecord",
  displayName: "Environmental Performance Record (環境性能記録)",
  pluralDisplayName: "Environmental Performance Record (環境性能記録)s",
  description: "A record of environmental performance metrics for a product or service used in comprehensive-evaluation (総合評価) contract bids.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    performanceMetric: str(),
    metricValue: dbl(),
    certificationLevel: str(),
    verifiedBy: str(),
    verifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceGovernor = defineObject({
  apiName: "ComplianceGovernor",
  displayName: "Compliance Governor (適合管理者)",
  pluralDisplayName: "Compliance Governor (適合管理者)s",
  description: "The automated governance actor that orchestrates compliance state transitions and enforces invariants across the green procurement workflow.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    governorName: str(),
    stateGraphId: str(),
    activePhaseCount: int(),
    isHealthy: bool(),
    lastHeartbeat: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry (監査台帳記録)",
  pluralDisplayName: "Audit Ledger Entry (監査台帳記録)s",
  description: "An immutable entry in the compliance audit ledger recording state transitions, decisions, and evidence submissions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    actorId: str(),
    evidenceHash: str(),
    decisionOutcome: str(),
    recordedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDesignatedItemBelongsToPhase = defineLink({
  apiName: "designatedItemBelongsToPhase",
  one: {
    object: objDesignatedProcurementItem,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompliancePhase,
    metadata: {
      apiName: "designatedItems",
      displayName: "designatedItems",
      pluralDisplayName: "designatedItems",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcurementEntitySubjectToItem = defineLink({
  apiName: "procurementEntitySubjectToItem",
  one: {
    object: objProcurementEntity,
    metadata: {
      apiName: "designatedItems",
      displayName: "designatedItems",
      pluralDisplayName: "designatedItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDesignatedProcurementItem,
    metadata: {
      apiName: "procurementEntities",
      displayName: "procurementEntities",
      pluralDisplayName: "procurementEntities",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPerformanceRecordSupportsEntity = defineLink({
  apiName: "performanceRecordSupportsEntity",
  one: {
    object: objEnvironmentalPerformanceRecord,
    metadata: {
      apiName: "procurementEntities",
      displayName: "procurementEntities",
      pluralDisplayName: "procurementEntities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementEntity,
    metadata: {
      apiName: "performanceRecords",
      displayName: "performanceRecords",
      pluralDisplayName: "performanceRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorOverseesPhase = defineLink({
  apiName: "governorOverseesPhase",
  one: {
    object: objComplianceGovernor,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompliancePhase,
    metadata: {
      apiName: "governors",
      displayName: "governors",
      pluralDisplayName: "governors",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLedgerEntryRecordsGovernorAction = defineLink({
  apiName: "ledgerEntryRecordsGovernorAction",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "governors",
      displayName: "governors",
      pluralDisplayName: "governors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceGovernor,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionAdvanceCompliancePhase = defineCreateObjectAction({
  objectType: objCompliancePhase,
  apiName: "advance-compliance-phase",
  displayName: "Advance Compliance Phase",
  description: "Transitions a compliance phase from in-progress to completed and advances to the next phase in the workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    estimatedDurationDays: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterDesignatedItem = defineCreateObjectAction({
  objectType: objDesignatedProcurementItem,
  apiName: "register-designated-item",
  displayName: "Register Designated Item",
  description: "Registers a new designated procurement item and links it to the applicable judgment criteria version.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    itemCode: reqStr(),
    itemCategory: reqStr(),
    judgmentCriteriaVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitPerformanceEvidence = defineCreateObjectAction({
  objectType: objEnvironmentalPerformanceRecord,
  apiName: "submit-performance-evidence",
  displayName: "Submit Performance Evidence",
  description: "Submits environmental performance metrics and certification evidence for comprehensive-evaluation contract bids.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    performanceMetric: reqStr(),
    metricValue: reqDbl(),
    certificationLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateComplianceGovernor = defineCreateObjectAction({
  objectType: objComplianceGovernor,
  apiName: "initiate-compliance-governor",
  displayName: "Initiate Compliance Governor",
  description: "Spins up a new Compliance Governor instance bound to a procurement entity's compliance workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    governorName: reqStr(),
    stateGraphId: reqStr(),
    activePhaseCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends an immutable entry to the audit ledger recording a state transition or decision outcome.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    actorId: reqStr(),
    evidenceHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
