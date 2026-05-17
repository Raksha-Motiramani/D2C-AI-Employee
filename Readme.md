# D2C AI Employee

An AI operations analyst for D2C brands that unifies data across SaaS systems, enables evidence-backed business chat, and autonomously recommends operational actions.

## Architecture Summary

The system ingests operational data from multiple SaaS connectors into a normalized universal event schema stored in PostgreSQL.

An AI chat layer uses controlled tool execution to retrieve evidence-backed data and generate cited responses through a local LLM (Ollama + Qwen2.5).

An autonomous refund-analysis agent continuously monitors merchant events, correlates refund spikes with support complaints, and generates operational recommendations.

BullMQ + Redis are used for scalable background execution and scheduling.

## System Architecture

```text
    Connectors
(Shopify / Stripe / Zendesk)
          ↓

    Normalization Layer
        (UnifiedEvent)

          ↓

    PostgreSQL
          ↓

    AI Tool Layer
          ↓

    Ollama (Qwen2.5)
          ↓

    Chat + Autonomous Agents
```

## Connectors

### Shopify
Chosen because it represents the operational source of truth for D2C commerce activity such as orders and refunds.

### Stripe
Chosen because payment systems provide financial signals including refunds and failed transactions.

### Zendesk
Chosen because support tickets contain operational pain signals that can be correlated with commerce and payment activity.

Together these systems enable cross-functional operational reasoning instead of isolated SaaS analytics.


## Universal Data Model

All connector data is normalized into a shared `UnifiedEvent` schema.

This abstraction allows:
- cross-tool reasoning,
- consistent AI tooling,
- provenance tracking,
- scalable connector onboarding.

Core fields:
- source
- sourceRecordId
- entityType
- amount
- status
- metadata
- rawPayload
- createdAt

Every event preserves provenance back to the original SaaS record.

## Why This Schema

The schema intentionally balances flexibility with operational consistency.

A single universal event model avoids connector-specific downstream logic while still preserving source-native payloads through `rawPayload`.

This enables:
- simpler AI tooling,
- scalable ingestion,
- auditability,
- future connector expansion.

## AI Chat Layer

The chat system uses controlled tool routing instead of unconstrained autonomous tool selection.

User intent is first classified into operational categories such as:
- refunds,
- support,
- orders.

Relevant tools retrieve structured evidence from PostgreSQL before passing context into the LLM.

This architecture was chosen to:
- reduce hallucination risk,
- enforce deterministic tool access,
- improve citation reliability.

## Citation System

Every numerical or operational claim is backed by explicit source citations.

Example:
[stripe:pay_2]
[zendesk:ticket_1]

This ensures:
- provenance,
- auditability,
- traceability,
- hallucination reduction.

## Autonomous Agent

The v0 AI employee continuously monitors refund activity and support complaints.

The agent:
1. detects refund spikes,
2. correlates operational complaints,
3. generates operational recommendations,
4. stores run logs and reasoning.

Example recommendation:
"Refund activity correlated with damaged-product complaints. Investigate warehouse packaging quality."

## Why This Agent

Refund analysis was chosen because it creates measurable operational and financial impact for D2C merchants.

It also demonstrates cross-tool reasoning by combining:
- commerce data,
- payment data,
- support signals.

## Scalability

The system is designed as a connector-driven ingestion architecture.

Scaling from 1 merchant to 10,000 merchants primarily impacts:
- ingestion throughput,
- queue depth,
- database write volume,
- agent execution concurrency.

To absorb this:
- ingestion is connector-isolated,
- BullMQ enables distributed background workers,
- normalization prevents connector-specific downstream logic,
- PostgreSQL indexing supports scalable querying.

Future production improvements would include:
- Kafka-based ingestion,
- partitioned event storage,
- horizontally scaled workers,
- streaming pipelines.

## Evaluation / Known Limitations

Current v0 limitations:
- mock SaaS datasets instead of live APIs,
- simple intent routing,
- heuristic operational analysis,
- limited historical trend analysis.

Potential failure modes:
- weak reasoning on sparse datasets,
- limited semantic understanding,
- noisy operational correlations.

## Time Spent

~14 hours across 3 focused development sessions.

## AI Tool Usage

LLMs were used to accelerate:
- boilerplate generation,
- architecture iteration,
- prompt refinement,
- implementation assistance.

Core architecture decisions, schema design, system decomposition, and engineering tradeoffs were manually directed and validated.

## What I Would Build Next

With another week I would:
- integrate real Shopify APIs,
- add historical trend analysis,
- introduce semantic search over operational events,
- improve autonomous action prioritization,
- add multi-merchant isolation and auth,
- deploy distributed workers.

## Local Setup

```bash
npm install

docker run --name postgres \
-e POSTGRES_USER=postgres \
-e POSTGRES_PASSWORD=password \
-e POSTGRES_DB=d2c_ai \
-p 5433:5432 \
-d postgres

docker run --name redis-container \
-p 6380:6379 \
-d redis

ollama pull qwen2.5:7b

npm run dev
```

