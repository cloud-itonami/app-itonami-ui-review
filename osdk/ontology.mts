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
  description: "Common governed interface for cloud-itonami/app-itonami-ui-review under ADR-2608130100 and ADR-0093.",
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

export const objReviewCase = defineObject({
  apiName: "ReviewCase",
  displayName: "Review Case",
  pluralDisplayName: "Review Cases",
  description: "A declarative test case defined in cases/review-cases.edn that specifies a UI/UX scenario to be evaluated against a target artifact.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    caseId: str(),
    scenarioName: str(),
    targetDigest: str(),
    browserStackShape: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReviewVerdict = defineObject({
  apiName: "ReviewVerdict",
  displayName: "Review Verdict",
  pluralDisplayName: "Review Verdicts",
  description: "The pure verdict produced by core.cljc after evaluating a review case against a target artifact on a real browser/device.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    verdictId: str(),
    passStatus: bool(),
    score: dbl(),
    findings: str(),
    reviewedAt: ts(),
    agentLoopIterations: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBrowserStackShape = defineObject({
  apiName: "BrowserStackShape",
  displayName: "BrowserStack Shape",
  pluralDisplayName: "BrowserStack Shapes",
  description: "A declarative shape (compat/browserstack-shape.json) describing browser/device configurations for the BrowserStack Open Source program.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shapeId: str(),
    browserName: str(),
    deviceType: str(),
    osVersion: str(),
    isOssEligible: bool(),
    lastSyncedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAgentSkill = defineObject({
  apiName: "AgentSkill",
  displayName: "Agent Skill",
  pluralDisplayName: "Agent Skills",
  description: "A skill definition (agent/SKILL.md) that governs the agent-driven live review loop described in ADR 0002.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    skillId: str(),
    skillName: str(),
    promptTemplate: str(),
    maxIterations: int(),
    isEnabled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMcpServerManifest = defineObject({
  apiName: "McpServerManifest",
  displayName: "MCP Server Manifest",
  pluralDisplayName: "MCP Server Manifests",
  description: "The MCP (Model Context Protocol) server manifest (mcp/ui-review/manifest.json) that exposes the UI review harness as an MCP tool.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    manifestId: str(),
    serverName: str(),
    protocolVersion: str(),
    toolCount: int(),
    isSelfCheckPassing: bool(),
    lastValidatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objArchitectureDecision = defineObject({
  apiName: "ArchitectureDecision",
  displayName: "Architecture Decision",
  pluralDisplayName: "Architecture Decisions",
  description: "An Architecture Decision Record (ADR) in docs/adr/ that documents design choices for the review harness.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    adrId: str(),
    title: str(),
    status: str(),
    decisionDate: ts(),
    isSuperseded: bool(),
    rationale: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCaseEvaluatesShape = defineLink({
  apiName: "caseEvaluatesShape",
  one: {
    object: objReviewCase,
    metadata: {
      apiName: "shapes",
      displayName: "shapes",
      pluralDisplayName: "shapes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBrowserStackShape,
    metadata: {
      apiName: "cases",
      displayName: "cases",
      pluralDisplayName: "cases",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVerdictFromCase = defineLink({
  apiName: "verdictFromCase",
  one: {
    object: objReviewVerdict,
    metadata: {
      apiName: "cases",
      displayName: "cases",
      pluralDisplayName: "cases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReviewCase,
    metadata: {
      apiName: "verdicts",
      displayName: "verdicts",
      pluralDisplayName: "verdicts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSkillDrivesVerdict = defineLink({
  apiName: "skillDrivesVerdict",
  one: {
    object: objAgentSkill,
    metadata: {
      apiName: "verdicts",
      displayName: "verdicts",
      pluralDisplayName: "verdicts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReviewVerdict,
    metadata: {
      apiName: "skills",
      displayName: "skills",
      pluralDisplayName: "skills",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkManifestExposesSkill = defineLink({
  apiName: "manifestExposesSkill",
  one: {
    object: objMcpServerManifest,
    metadata: {
      apiName: "skills",
      displayName: "skills",
      pluralDisplayName: "skills",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAgentSkill,
    metadata: {
      apiName: "manifests",
      displayName: "manifests",
      pluralDisplayName: "manifests",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAdrGovernsShape = defineLink({
  apiName: "adrGovernsShape",
  one: {
    object: objArchitectureDecision,
    metadata: {
      apiName: "shapes",
      displayName: "shapes",
      pluralDisplayName: "shapes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBrowserStackShape,
    metadata: {
      apiName: "adrs",
      displayName: "adrs",
      pluralDisplayName: "adrs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterReviewCase = defineCreateObjectAction({
  objectType: objReviewCase,
  apiName: "register-review-case",
  displayName: "Register Review Case",
  description: "Registers a new review case from cases/review-cases.edn into the ontology for tracking and execution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    caseId: reqStr(),
    scenarioName: reqStr(),
    targetDigest: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordVerdict = defineCreateObjectAction({
  objectType: objReviewVerdict,
  apiName: "record-verdict",
  displayName: "Record Verdict",
  description: "Records a verdict produced by the agent loop (src/ui_review/agent_loop.cljc) against a review case.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    verdictId: reqStr(),
    passStatus: reqBool(),
    score: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncBrowserstackShape = defineCreateObjectAction({
  objectType: objBrowserStackShape,
  apiName: "sync-browserstack-shape",
  displayName: "Sync BrowserStack Shape",
  description: "Syncs or updates a BrowserStack shape declaration from compat/browserstack-shape.json.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shapeId: reqStr(),
    browserName: reqStr(),
    deviceType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateMcpManifest = defineCreateObjectAction({
  objectType: objMcpServerManifest,
  apiName: "validate-mcp-manifest",
  displayName: "Validate MCP Manifest",
  description: "Runs mcp_selfcheck.cljc to validate the MCP server manifest and updates the self-check status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    manifestId: reqStr(),
    serverName: reqStr(),
    protocolVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAcceptArchitectureDecision = defineCreateObjectAction({
  objectType: objArchitectureDecision,
  apiName: "accept-architecture-decision",
  displayName: "Accept Architecture Decision",
  description: "Marks an ADR as accepted and records the decision date.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    adrId: reqStr(),
    title: reqStr(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
