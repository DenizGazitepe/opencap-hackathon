---
type: Portfolio Item
title: "3C.Distill – Domain Small Language Models"
description: "3C.Distill fine-tunes and distills compact domain-specific language models on client data for lower cost, lower latency and full control over data and model weights."
tags: [ai, distill, small-language-models, fine-tuning, data-sovereignty]
sensitivity: internal
portfolio: ai
brand: 3C.Distill
maturity: 4
owner: "Kenji Morimoto"
delivery_models: [time-and-materials]
eu_ai_act_risk: limited
status: stable
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
verified: { by: human:kmorimoto, at: 2026-11-17T09:30:00Z }
stale_after: 2027-05-17T09:00:00Z
---

# Summary

3C.Distill creates sovereign, domain-specific small language models. Fine-tuning and distillation on your own data deliver frontier-level quality on your tasks at a fraction of cost and latency, fully under your control. Part of the [3C.AI portfolio](../overview/portfolio-overview.md).

# Business Value

Cuts inference cost and latency for high-volume language tasks while data and model weights stay in client hands. Domain models outperform general-purpose models on specialized vocabulary and document formats.

# Customer Needs

- Large frontier models become expensive at high request volumes.
- Sensitive data cannot leave the client environment.
- General models misread industry vocabulary and document formats.
- Latency rules out interactive and edge scenarios.

# Scope of Services

- Feasibility analysis comparing prompting, fine-tuning and distillation for each language task.
- Training data curation: selection, anonymization, labeling and synthetic data generation.
- Fine-tuning and distillation of open-weight models with LoRA and teacher-student methods.
- Task benchmarks against general-purpose models with agreed acceptance thresholds.
- Packaging for deployment: quantization, model registry entry and serving configuration handover.

# Target Customers

- CTOs and heads of AI in data-sensitive industries
- Teams processing documents at high volume
- Public sector bodies and regulated enterprises
- Product teams embedding language features

# Typical Use Cases

**Document classification and extraction.** A compact model reads contracts, forms and reports in industry-specific formats, classifies them and extracts key fields at low latency and cost, entirely inside the client environment.

**Domain assistants and copilots.** Small models power drafting and question answering for specialized vocabularies such as technical service, legal or travel, and serve large request volumes without frontier-model costs.

**Edge and on-premises language features.** Distilled models run in restricted environments without external connectivity, such as secure facilities or devices with limited compute, and still handle domain tasks reliably.

# Differentiators

- The first structured method for sovereign small-model programs
- Unique teacher-student pipeline for domain vocabularies
- Complete data-to-model workflow from a single team
- Domain models that beat frontier models on your tasks

# Responsible AI

- EU AI Act risk class: limited; model cards document intended use, limits and transparency duties.
- Human oversight: outputs used for consequential decisions are reviewed by humans; business owners approve thresholds.
- Data and transparency: training data lineage, anonymization and licensing are documented for every model.

# Technologies and Platforms

- Hugging Face Transformers and PEFT
- Open-weight models such as Llama, Mistral, Qwen and Gemma
- vLLM and ONNX Runtime for serving
- NVIDIA NeMo
- Databricks Mosaic AI and Azure Machine Learning
- MLflow for experiment tracking and model registry

# Solution Blueprints

- [Small-Model Distillation](../blueprints/small-model-distillation.md)
- [Evaluation Harness](../blueprints/evaluation-harness.md)

# Delivery Model

Time & Materials with small expert teams, typically starting with a short feasibility sprint and continuing in iterations per language task.

# References

- [Reference: Document Classification for a Public Authority](../references/distill-public-sector-document-classification.md) - Public Sector, 6 3C staff
- [Reference: Domain Copilot for a Travel Group](../references/distill-travel-domain-copilot.md) - Travel, 9 3C staff

# Maturity

**4/10** – Delivered for selected clients; approach validated.

# Owner

- Kenji Morimoto, Offering Owner

# Sales Assets

- [Factsheet](https://intranet.3c.example/portfolio/ai/distill/factsheet)
- [Pitch Deck](https://intranet.3c.example/portfolio/ai/distill/pitch-deck)
- [Demo Video](https://intranet.3c.example/portfolio/ai/distill/demo-video)
