<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-ui-review — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-ui-review-v1`
- **Display Name**: Itonami UI Review Harness
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `uiReviewHarnessToRepositoryAnchor` -> `gov.RepositoryAnchor`, `uiReviewHarnessToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 5 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ReviewCase` (PK: `entityId`) — A single UI/UX review scenario targeting an Otehon shell build or dApp artifact, executed via BrowserStack real-browser sessions.
- `ReviewVerdict` (PK: `entityId`) — The structured outcome of a review case execution, recording pass/fail status, findings, and the agent or human who produced it.
- `ArchitectureDecision` (PK: `entityId`) — An Architecture Decision Record (ADR) governing review harness design choices, such as BrowserStack OSS eligibility or agent-driven review adoption.
- `AgentSkill` (PK: `entityId`) — A skill definition used by the itonami review agent loop to drive automated UI/UX inspection via MCP tool calls.
- `BrowserStackShape` (PK: `entityId`) — A declarative shape describing a browser/device combination for BrowserStack real-browser session provisioning.
- `McpServerManifest` (PK: `entityId`) — A manifest describing an MCP (Model Context Protocol) server endpoint used by the review agent for tool discovery and invocation.
