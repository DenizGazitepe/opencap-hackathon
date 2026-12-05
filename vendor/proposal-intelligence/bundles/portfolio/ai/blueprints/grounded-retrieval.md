---
type: Solution Blueprint
title: "Grounded Retrieval"
description: "Reusable architecture pattern for permission-aware, citation-backed retrieval over enterprise content using hybrid search and knowledge graphs."
tags: [ai, blueprint, rag, knowledge-graph, retrieval]
sensitivity: internal
portfolio: ai
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
---

# Purpose

Describes how 3C builds retrieval-augmented generation that answers only from approved enterprise content, respects source permissions and cites its sources. It is the common base for knowledge assistants and for agents that need enterprise knowledge.

# Architecture Components

- Source connectors with incremental sync and access-control metadata
- Ingestion pipeline for parsing, chunking, enrichment and entity extraction
- Hybrid index combining keyword, vector and knowledge graph retrieval
- Permission filter applying source entitlements at query time
- Re-ranker and answer generator with mandatory citations
- Feedback capture and content quality dashboard

# Flow

1. Connectors sync documents and permissions from source systems.
2. The pipeline parses, chunks and enriches content and builds graph relations.
3. A user query is rewritten and run against the hybrid index with the user's entitlements.
4. Re-ranked passages are passed to the model with instructions to answer only from them.
5. The answer is returned with citations; low-confidence answers fall back to a refusal or a handover.
6. Feedback and evaluation results drive content and index improvements.

# Guardrails

- Answers without supporting passages are refused, not guessed.
- Entitlements are checked at query time, never cached across users.
- PII and retention rules are applied during ingestion.
- Content owners are named per source, and stale or withdrawn documents are removed from the index promptly.
- Retrieval quality is evaluated on a golden question set before each release and after major content changes.

# Used By

- [3C.AgentMesh](../items/agent-mesh.md) - Enterprise Agent Platform
- [3C.KnowledgeCore](../items/knowledge-core.md) - Grounded Enterprise Assistants
