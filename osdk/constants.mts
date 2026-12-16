export const REPO_FULL_NAME = "cloud-itonami/app-itonami-ui-review" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-ui-review-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.uireviewharness" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiUiReview" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami UI Review Harness" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the BrowserStack OSS-compatible UI/UX review harness covering review cases, verdicts, architecture decisions, agent skills, browser shapes, and MCP server manifests." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "uiReviewHarnessToRepositoryAnchor",
    "fromObject": "ReviewCase",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "uiReviewHarnessToCanonicalParent",
    "fromObject": "ReviewCase",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 5 as const;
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
  "ArchitectureDecision": "entityId",
  "AgentSkill": "entityId",
  "BrowserStackShape": "entityId",
  "McpServerManifest": "entityId"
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
  "accept-architecture-decision": {
    "objectType": "ArchitectureDecision",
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
  "activate-agent-skill": {
    "objectType": "AgentSkill",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
