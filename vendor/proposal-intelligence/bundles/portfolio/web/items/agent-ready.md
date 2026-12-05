---
type: Portfolio Item
title: "3C.AgentReady – Agentic Commerce Enablement"
description: Makes commerce estates transaction-ready for AI shopping agents through machine-readable catalogs, UCP, ACP and AP2 protocol support, AI checkout and idempotent order APIs.
tags: [web, agent-ready, agentic-commerce, ai-checkout, protocols]
sensitivity: internal
portfolio: web
brand: 3C.AgentReady
maturity: 4
owner: Jonas Eriksen
delivery_models: [time-and-materials, fixed-price]
status: stable
generated: { by: 3c-knowledge-agent/1.0, at: 2026-11-17T09:00:00Z }
verified: { by: human:jeriksen, at: 2026-11-17T09:00:00Z }
stale_after: 2027-05-17T09:00:00Z
---

# Summary

Makes brands transaction-ready for AI shopping agents with machine-readable catalogs, agent commerce protocols (UCP, ACP, AP2), AI checkout and idempotent order APIs under fraud and consent controls. Part of the [3C.Web portfolio](../overview/portfolio-overview.md).

# Business Value

Captures revenue from purchases initiated by AI assistants and agents while keeping control of brand, payment security and the customer relationship.

# Customer Needs

- AI assistants begin to buy on behalf of consumers and businesses.
- Product data is built for pages, not for machine consumption.
- Checkout assumes a human clicking through a browser session.
- Payment, consent and fraud controls for agent-initiated orders are undefined.
- Competing agent protocols create integration uncertainty.

# Scope of Services

- Agent-readiness assessment of catalog, price, availability, order and returns data.
- Machine-readable catalog and offer feeds with real-time price and stock signals.
- UCP, ACP and AP2 endpoints plus MCP-based commerce tools.
- AI checkout flows with delegated payment tokens, consent capture and spending mandates.
- Idempotent order, cancellation and returns APIs with agent identity verification and rate limits.
- Fraud, dispute and audit-trail controls for agent-initiated transactions.
- Protocol conformance test harness with simulated shopping agents.

# Target Customers

- Retailers and marketplaces
- Consumer goods brands with direct-to-consumer channels
- Travel and ticketing platforms
- Telecom and automotive retail
- Heads of digital commerce, payments and e-commerce engineering

# Typical Use Cases

Typical use cases are described in [3C.AgentReady – Typical Use Cases](agent-ready-use-cases.md).

# Differentiators

- Protocol adapter accelerator covering UCP, ACP and AP2
- Lessons from first live agent checkout rollouts
- Simulated shopping-agent harness for pre-launch validation
- Tested with leading payment providers' agent payment tokens

# Technologies and Platforms

- Universal Commerce Protocol (UCP), Agentic Commerce Protocol (ACP), Agent Payments Protocol (AP2)
- Model Context Protocol (MCP) for commerce tools
- Stripe, Adyen, Visa Intelligent Commerce, Mastercard Agent Pay
- commercetools, Adobe Commerce, Salesforce Commerce Cloud, Shopify Plus
- schema.org Product and Offer, GS1 Digital Link
- PIM platforms such as Akeneo and Salsify
- OpenAPI, Kafka event streaming, API gateways
- OWASP API Security controls and 3-D Secure

# Delivery Model

Time & Materials for assessment and build sprints. Fixed Price for protocol enablement packages with defined endpoints and test scope.

# References

- [Reference: Agent-ready product data for a consumer goods brand](../references/agent-ready-consumer-goods-product-feeds.md) - consumer-goods, 22 3C staff
- [Reference: AI checkout for a North American retailer](../references/agent-ready-retail-ai-checkout.md) - retail, 28 3C staff
- [Reference: Agent booking pilot for a travel platform](../references/agent-ready-travel-agent-booking-pilot.md) - travel, 9 3C staff

# Maturity

**4/10** – Delivered in several rollouts; patterns being industrialized.

# Owner

- Jonas Eriksen, Offering Owner

# Sales Assets

- [Factsheet](https://intranet.3c.example/portfolio/web/agent-ready/factsheet)
- [Pitch Deck](https://intranet.3c.example/portfolio/web/agent-ready/pitch-deck)
- [Architecture Poster](https://intranet.3c.example/portfolio/web/agent-ready/architecture-poster)
- [Demo Video](https://intranet.3c.example/portfolio/web/agent-ready/demo-video)
