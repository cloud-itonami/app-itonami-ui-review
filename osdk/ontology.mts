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

export const objReviewCase = defineObject({
  apiName: "ReviewCase",
  displayName: "Review Case",
  pluralDisplayName: "Review Cases",
  description: "A single UI/UX review scenario targeting an Otehon shell build or dApp artifact, executed via BrowserStack real-browser sessions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    caseTitle: str(),
    targetDigest: str(),
    reviewStatus: str(),
    priority: int(),
    isAutomated: bool(),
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

export const objReviewVerdict = defineObject({
  apiName: "ReviewVerdict",
  displayName: "Review Verdict",
  pluralDisplayName: "Review Verdicts",
  description: "The structured outcome of a review case execution, recording pass/fail status, findings, and the agent or human who produced it.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    verdictOutcome: str(),
    confidenceScore: dbl(),
    findingsSummary: str(),
    isBlocking: bool(),
    reviewedAt: ts(),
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

export const objArchitectureDecision = defineObject({
  apiName: "ArchitectureDecision",
  displayName: "Architecture Decision",
  pluralDisplayName: "Architecture Decisions",
  description: "An Architecture Decision Record (ADR) governing review harness design choices, such as BrowserStack OSS eligibility or agent-driven review adoption.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    adrNumber: int(),
    decisionTitle: str(),
    decisionStatus: str(),
    rationale: str(),
    decidedAt: ts(),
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

export const objAgentSkill = defineObject({
  apiName: "AgentSkill",
  displayName: "Agent Skill",
  pluralDisplayName: "Agent Skills",
  description: "A skill definition used by the itonami review agent loop to drive automated UI/UX inspection via MCP tool calls.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    skillName: str(),
    skillDescription: str(),
    isActive: bool(),
    invocationCount: int(),
    lastInvokedAt: ts(),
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

export const objBrowserStackShape = defineObject({
  apiName: "BrowserStackShape",
  displayName: "BrowserStack Shape",
  pluralDisplayName: "BrowserStack Shapes",
  description: "A declarative shape describing a browser/device combination for BrowserStack real-browser session provisioning.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    browserName: str(),
    deviceType: str(),
    viewportWidth: int(),
    viewportHeight: int(),
    isOssEligible: bool(),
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

export const objMcpServerManifest = defineObject({
  apiName: "McpServerManifest",
  displayName: "MCP Server Manifest",
  pluralDisplayName: "MCP Server Manifests",
  description: "A manifest describing an MCP (Model Context Protocol) server endpoint used by the review agent for tool discovery and invocation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    serverName: str(),
    serverVersion: str(),
    toolCount: int(),
    isReachable: bool(),
    lastProbedAt: ts(),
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

export const linkReviewCaseHasVerdict = defineLink({
  apiName: "reviewCaseHasVerdict",
  one: {
    object: objReviewCase,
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
      apiName: "reviewCase",
      displayName: "reviewCase",
      pluralDisplayName: "reviewCase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReviewCaseUsesBrowserShape = defineLink({
  apiName: "reviewCaseUsesBrowserShape",
  one: {
    object: objReviewCase,
    metadata: {
      apiName: "browserShapes",
      displayName: "browserShapes",
      pluralDisplayName: "browserShapes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBrowserStackShape,
    metadata: {
      apiName: "reviewCases",
      displayName: "reviewCases",
      pluralDisplayName: "reviewCases",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAgentSkillInvokesMcpServer = defineLink({
  apiName: "agentSkillInvokesMcpServer",
  one: {
    object: objAgentSkill,
    metadata: {
      apiName: "mcpServers",
      displayName: "mcpServers",
      pluralDisplayName: "mcpServers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMcpServerManifest,
    metadata: {
      apiName: "agentSkills",
      displayName: "agentSkills",
      pluralDisplayName: "agentSkills",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkArchitectureDecisionGovernsReviewCase = defineLink({
  apiName: "architectureDecisionGovernsReviewCase",
  one: {
    object: objArchitectureDecision,
    metadata: {
      apiName: "governedCases",
      displayName: "governedCases",
      pluralDisplayName: "governedCases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReviewCase,
    metadata: {
      apiName: "governingDecision",
      displayName: "governingDecision",
      pluralDisplayName: "governingDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReviewVerdictInfluencesDecision = defineLink({
  apiName: "reviewVerdictInfluencesDecision",
  one: {
    object: objReviewVerdict,
    metadata: {
      apiName: "influencedDecisions",
      displayName: "influencedDecisions",
      pluralDisplayName: "influencedDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objArchitectureDecision,
    metadata: {
      apiName: "influencingVerdicts",
      displayName: "influencingVerdicts",
      pluralDisplayName: "influencingVerdicts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "uiReviewHarnessToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "uiReviewHarnessGovernedRecords",
      displayName: "uiReviewHarnessGovernedRecords",
      pluralDisplayName: "uiReviewHarnessGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReviewCase,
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
  apiName: "uiReviewHarnessToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "uiReviewHarnessDomainItems",
      displayName: "uiReviewHarnessDomainItems",
      pluralDisplayName: "uiReviewHarnessDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReviewCase,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterReviewCase = defineCreateObjectAction({
  objectType: objReviewCase,
  apiName: "register-review-case",
  displayName: "Register Review Case",
  description: "Registers a new UI/UX review case with target artifact digest, priority, and automation flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    caseTitle: reqStr(),
    targetDigest: reqStr(),
    reviewStatus: reqStr(),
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
  displayName: "Record Review Verdict",
  description: "Records a structured verdict outcome for a review case, including confidence score and blocking flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    verdictOutcome: reqStr(),
    confidenceScore: reqDbl(),
    findingsSummary: reqStr(),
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
  description: "Transitions an ADR from proposed to accepted status, recording the decision timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    adrNumber: reqInt(),
    decisionTitle: reqStr(),
    decisionStatus: reqStr(),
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
  description: "Synchronizes a browser/device shape declaration against the BrowserStack OSS eligibility matrix.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    browserName: reqStr(),
    deviceType: reqStr(),
    viewportWidth: reqInt(),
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
  description: "Runs the MCP self-check probe against a server manifest and updates reachability status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    serverName: reqStr(),
    serverVersion: reqStr(),
    toolCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateAgentSkill = defineCreateObjectAction({
  objectType: objAgentSkill,
  apiName: "activate-agent-skill",
  displayName: "Activate Agent Skill",
  description: "Enables or disables an agent skill in the review agent loop and resets invocation counters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    skillName: reqStr(),
    skillDescription: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
