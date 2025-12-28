import { Injectable } from '@nestjs/common';
import { ClientChannelConfigsService } from '../client-channel-configs/client-channel-configs.service';
import { Types } from 'mongoose';

export interface ResolvedTool {
  integrationInstanceId: Types.ObjectId;
  tool: string;
}

@Injectable()
export class ToolResolutionService {
  constructor(
    private readonly clientChannelConfigsService: ClientChannelConfigsService,
  ) {}

  /**
   * Resolves a tool for a given ability based on client and channel configuration.
   *
   * This service ONLY resolves which integration instance and tool to use.
   * It does NOT execute the tool or call external APIs.
   *
   * @param clientId - The client ID
   * @param channelId - The channel ID
   * @param ability - The ability to resolve (e.g., 'book_meeting')
   * @returns ResolvedTool containing integrationInstanceId and tool name, or null if not found
   */
  async resolveTool(
    clientId: string,
    channelId: string,
    ability: string,
  ): Promise<ResolvedTool | null> {
    // Look up the ClientChannelConfig
    const config = await this.clientChannelConfigsService.findByClientAndChannel(
      clientId,
      channelId,
    );

    if (!config || !config.enabled) {
      return null;
    }

    // Find the tool binding for the requested ability
    const binding = config.toolBindings.find(
      (tb) => tb.ability === ability,
    );

    if (!binding) {
      return null;
    }

    // Return the resolved tool
    return {
      integrationInstanceId: binding.integrationInstanceId,
      tool: binding.tool,
    };
  }

  /**
   * Resolves all tools configured for a given client and channel.
   *
   * @param clientId - The client ID
   * @param channelId - The channel ID
   * @returns Array of abilities mapped to their resolved tools
   */
  async resolveAllTools(
    clientId: string,
    channelId: string,
  ): Promise<Array<{ ability: string; resolvedTool: ResolvedTool }>> {
    const config = await this.clientChannelConfigsService.findByClientAndChannel(
      clientId,
      channelId,
    );

    if (!config || !config.enabled) {
      return [];
    }

    return config.toolBindings.map((binding) => ({
      ability: binding.ability,
      resolvedTool: {
        integrationInstanceId: binding.integrationInstanceId,
        tool: binding.tool,
      },
    }));
  }
}
