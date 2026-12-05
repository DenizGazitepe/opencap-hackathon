---
type: Solution Blueprint
title: "Evaluation Harness"
description: "Reusable architecture pattern for systematic, repeatable evaluation of models, retrieval pipelines and agents before and after release."
tags: [ai, blueprint, evaluation, quality, red-teaming]
sensitivity: internal
portfolio: ai
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
---

# Purpose

Gives every AI system the same repeatable quality gate: curated test sets, automated metrics, human review and security probing. Results become evidence packs for release decisions and audits.

# Architecture Components

- Versioned golden datasets and scenario libraries per use case
- Automated metric runners for accuracy, groundedness, toxicity and cost
- LLM-as-judge scoring calibrated against human ratings
- Adversarial test suite for prompt injection, jailbreaks and data leakage
- Experiment tracking and result storage with full reproducibility
- Report generator producing evidence packs and release scorecards

# Flow

1. Define quality criteria and acceptance thresholds with the business owner.
2. Curate or generate test sets and scenarios, and version them.
3. Run automated metrics and adversarial tests against each candidate version.
4. Calibrate judge scores with a sample of human ratings.
5. Compile the evidence pack and decide on release with named approvers.
6. Re-run the suite on every model, prompt or data change.

# Guardrails

- Test sets are separated from training and tuning data.
- Acceptance thresholds are agreed before testing starts, not afterwards.
- High-risk systems require human review of a defined sample of results.
- Evaluation results are stored immutably with the exact model, prompt and data versions used.
- Failed gates block release until findings are fixed or formally accepted by the named approver.

# Used By

- [3C.AgentMesh](../items/agent-mesh.md) - Enterprise Agent Platform
- [3C.Distill](../items/distill.md) - Domain Small Language Models
- [3C.EnterpriseTwin](../items/enterprise-twin.md) - Agent-Simulated Decision Twin
- [3C.KnowledgeCore](../items/knowledge-core.md) - Grounded Enterprise Assistants
- [3C.TrustLayer](../items/trust-layer.md) - AI Governance & Assurance
