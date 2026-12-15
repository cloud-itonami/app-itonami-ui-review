export const REPO_FULL_NAME = "cloud-itonami/app-itonami-ui-review" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-ui-review-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.uireviewharness" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiUiReview" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami UI Review Harness" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the BrowserStack OSS-compatible UI/UX review harness that evaluates Awai Otehon OS shell builds and itonami dApp artifacts on real browsers and devices." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/ui-review-harness-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ReviewCase": "entityId",
  "ReviewVerdict": "entityId",
  "BrowserStackShape": "entityId",
  "AgentSkill": "entityId",
  "McpServerManifest": "entityId",
  "ArchitectureDecision": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-review-case": {
    "objectType": "ReviewCase",
    "primaryKey": "entityId"
  },
  "record-verdict": {
    "objectType": "ReviewVerdict",
    "primaryKey": "entityId"
  },
  "sync-browserstack-shape": {
    "objectType": "BrowserStackShape",
    "primaryKey": "entityId"
  },
  "validate-mcp-manifest": {
    "objectType": "McpServerManifest",
    "primaryKey": "entityId"
  },
  "accept-architecture-decision": {
    "objectType": "ArchitectureDecision",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
