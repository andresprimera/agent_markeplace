# Workload Abstraction Layer - Implementation Questions

These questions need to be answered before completing the full service implementation.

## 1. Token Recording Entry Point

**Question**: Where in the current codebase are LLM/AI calls being made?

**Context**: We need to know where `TokenAccountingService.recordUsage()` should be called from.

**Options**:
- Existing service that calls the LLM
- Will be integrated later when LLM integration is built
- Other location

**Decision needed**: Identify the integration point for token recording.

---

## 2. Billing Period Definition

**Question**: What defines a billing period?

**Options**:
- Monthly calendar (1st to end of month)
- Anniversary-based (from integration instance creation date)
- Custom period length
- Other

**Decision needed**: Specify the billing period calculation logic.

---

## 3. `includedTokens` in AgentRate

**Question**: The current `AgentRate` schema doesn't have an `includedTokens` field.

**Options**:
- Add `includedTokens: number` field to AgentRate schema
- Calculate from existing fields (which ones?)
- Store separately in a configuration table
- Other approach

**Decision needed**: Define how included tokens are stored and retrieved.

---

## 4. Workload Aggregation Trigger

**Question**: How should workload aggregation be triggered?

**Options**:
- Cron job (e.g., end of each month)
- Manual API endpoint
- Both
- Event-driven (on period boundary)
- Other

**Decision needed**: Specify the trigger mechanism for aggregation.

---

## 5. Client Reference

**Question**: Is there a formal Client/Tenant schema?

**Context**: I see `clientId` in `IntegrationInstance` but no separate Client schema file.

**Options**:
- `clientId` is just an ObjectId reference without formal schema
- There is a clients collection (specify location)
- Clients are defined elsewhere
- Other

**Decision needed**: Clarify the client data model.

---

## 6. Additional Considerations

### Token Storage Strategy
- Should raw token usage be stored in a separate collection before aggregation?
- Or accumulated directly into WorkloadUsage?

### Historical Queries
- Do we need to query token usage in real-time before period ends?
- Should there be a separate `TokenUsage` collection for raw events?

### Rate Changes Mid-Period
- How do we handle `AgentRate` changes during an active billing period?
- Should we snapshot the rate at period start?

---

## Next Steps

1. Answer questions 1-5
2. Review additional considerations
3. Complete service implementation
4. Add API endpoints if needed
5. Implement aggregation trigger logic
