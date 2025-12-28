import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { WorkloadUsage } from './workload-usage.schema';
import { WorkloadUsageService } from './workload-usage.service';
import { AgentRatesService } from '../agent-rates/agent-rates.service';
import { TokenAccountingService } from './token-accounting.service';

/**
 * WorkloadAggregationService
 *
 * Responsibilities:
 * - Run at billing-period boundaries
 * - For each active integration instance:
 *   1. Load AgentRate
 *   2. Read total tokens used
 *   3. Compute workload metrics
 *   4. Persist WorkloadUsage
 *
 * Key Rules:
 * - Snapshot includedTokens from AgentRate at period start
 * - Never re-query mutable pricing data later
 * - Guarantees historical correctness
 */
@Injectable()
export class WorkloadAggregationService {
  constructor(
    private readonly workloadUsageService: WorkloadUsageService,
    private readonly agentRatesService: AgentRatesService,
    private readonly tokenAccountingService: TokenAccountingService,
  ) {}

  /**
   * Aggregates workload for a specific integration instance and period.
   *
   * TODO: Define billing period calculation logic
   * - Monthly calendar (1st to end of month)?
   * - Anniversary-based (from integration creation date)?
   * - Custom period length?
   *
   * TODO: Define trigger mechanism
   * - Cron job at period boundaries?
   * - Manual API endpoint?
   * - Event-driven?
   *
   * @param integrationInstanceId - The integration instance to aggregate
   * @param agentRateId - The agent rate to use for includedTokens snapshot
   * @param periodStart - Start of the billing period
   * @param periodEnd - End of the billing period
   */
  async aggregateForPeriod(
    integrationInstanceId: Types.ObjectId,
    agentRateId: Types.ObjectId,
    clientId: Types.ObjectId,
    agentId: Types.ObjectId,
    periodStart: Date,
    periodEnd: Date,
  ): Promise<WorkloadUsage> {
    // TODO: Implement aggregation logic

    // Step 1: Load AgentRate and snapshot includedTokens
    const agentRate = await this.agentRatesService.findById(
      agentRateId.toString(),
    );
    if (!agentRate) {
      throw new Error(`AgentRate not found: ${agentRateId}`);
    }

    // TODO: Verify agentRate has includedTokens field after schema update
    const includedTokens = (agentRate as any).includedTokens;
    if (!includedTokens) {
      throw new Error(
        `AgentRate ${agentRateId} missing includedTokens field`,
      );
    }

    // Step 2: Get total tokens used for the period
    const tokensUsed = await this.tokenAccountingService.getTokensForPeriod(
      integrationInstanceId,
      periodStart,
      periodEnd,
    );

    // Step 3: Compute workload metrics
    const workloadRatio = tokensUsed / includedTokens;
    const exceeded = workloadRatio > 1;

    // Step 4: Persist WorkloadUsage
    const workloadUsage = await this.workloadUsageService.create({
      clientId,
      agentId,
      integrationInstanceId,
      periodStart,
      periodEnd,
      tokensUsed,
      includedTokens, // SNAPSHOTTED - never re-query
      workloadRatio,
      exceeded,
      createdAt: new Date(),
    });

    return workloadUsage;
  }

  /**
   * Aggregates workload for all active integration instances.
   *
   * TODO: Implement logic to:
   * 1. Find all active integration instances
   * 2. Determine current billing period for each
   * 3. Call aggregateForPeriod for each instance
   * 4. Handle errors gracefully (e.g., skip failed instances, log errors)
   */
  async aggregateAll(): Promise<void> {
    // TODO: Implement batch aggregation
    throw new Error('Not implemented: aggregateAll - see TODO comments');
  }
}
