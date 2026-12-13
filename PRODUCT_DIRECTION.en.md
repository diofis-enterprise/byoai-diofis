# BYOAI — product direction (normative)
[Bahasa Indonesia](PRODUCT_DIRECTION.md) | English

**Bring Your Own AI, Share Your Expertise.** BYOAI is a cross-domain open methodology and knowledge platform, not an app builder, prompt marketplace, model host or consultancy subscription. Users bring an AI and a need; experts bring an AI and expertise. AI can draft a framework before an expert is available. Expert input can improve or validate a particular version; neither authorship nor a badge proves quality.

The reusable asset is an executable, inspectable method: question selection, evidence, decision rules, exceptions, boundaries, checks and a suitable output. A guide may produce a PRD, operating analysis, learning plan or another domain-appropriate result. Ask one consequential question at a time where interviews are appropriate; two opening turns are not a deadline. Keep open decisions explicit, allow quick provisional drafts and PRD-only requests. Compose domain, interview, validation and execution methods when relevant, with provenance and explicit conflict resolution. Composition automation is planned, not live.

## Two contribution paths
- **Expert Studio:** author and revise methods without coding or operating a server. Private drafts and voluntary publication, with rights, moderation and version-specific evidence. PR #1 contains an unmerged prototype.
- **Learning Lab:** independent empirical evaluation for all frameworks, including AI-authored drafts; opt-in reviewed excerpts, private research storage, not project memory. No automatic recording, publication, training or framework update.

Evaluate framework consistency, interview/process quality and output correctness separately. Deterministic checks, calibrated AI judges, cross-model experiments, user feedback and expert review are distinct evidence. Distinguish origin (AI/human/mixed) from community review, expert enhancement, expert validation and field testing. Scope evidence to the exact version; revisit affected evidence after revisions. Protocol tests do not certify outputs. Portable guidance does not guarantee identical AI behavior.

Research loop: approved contributions → curated provenance → independent evaluation → hypothesis → offline experiment → review and regression → PR/release. Future ML is optional and needs data, appropriate permissions, governance and separate approval; Phase 1 consent is for framework-quality research/evaluation, not training or arbitrary third-party processing.

## Boundaries
- Free shared SaaS and open-source self-hosting are product goals; users pay their chosen model provider if applicable. Core runtime must not depend on paid inference or call models for users. Separately authorized offline research/ML may use researchers' models or statistical tools without adding a runtime dependency.
- Project memory is optional and private; current implementation is app-oriented, general-purpose context is a future goal. Catalog access requires no project or key.
- Open frameworks do not imply public user data. Review licenses and distribution rights before expansion. Quotas, deletion and portability require continued work.
- Do not change existing BRIDGE deployment, canonical domain or DNS merely to pursue self-hosting.

## Checkpoint
Feature development is paused as of 2026-12-13. Reported production baseline is `355048e` (PR #7); remote MCP, two skills, adaptive App Builder and Learning Lab capture are deployed. Actual model-quality benchmarks and real contributed-session validation remain pending. PR #1 is an unmerged, conflicting candidate, not production. Read [PRD](PRD.en.md), [architecture](ARCHITECTURE.md), [roadmap](ROADMAP.md) and [project memory](PROJECT_MEMORY.md). Indonesian direction contains the detailed domain examples and quality-label evidence requirements.
