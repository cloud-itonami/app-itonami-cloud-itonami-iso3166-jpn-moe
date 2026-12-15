export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-jpn-moe" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.moegreenprocurementcompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166JpnMoe" as const;
export const ONTOLOGY_DISPLAY_NAME = "MOE Green Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for navigating Green Purchasing Law (グリーン購入法) and Environmentally-Conscious Contracts Law (環境配慮契約法) compliance for Japan MOE-designated procurement entities." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/moe-green-procurement-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DesignatedProcurementItem": "entityId",
  "CompliancePhase": "entityId",
  "ProcurementEntity": "entityId",
  "EnvironmentalPerformanceRecord": "entityId",
  "ComplianceGovernor": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "advance-compliance-phase": {
    "objectType": "CompliancePhase",
    "primaryKey": "entityId"
  },
  "register-designated-item": {
    "objectType": "DesignatedProcurementItem",
    "primaryKey": "entityId"
  },
  "submit-performance-evidence": {
    "objectType": "EnvironmentalPerformanceRecord",
    "primaryKey": "entityId"
  },
  "initiate-compliance-governor": {
    "objectType": "ComplianceGovernor",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
