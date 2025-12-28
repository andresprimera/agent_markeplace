import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { LoggerModule } from './logger/logger.module';
import { ChannelsModule } from './channels/channels.module';
import { AgentsModule } from './agents/agents.module';
import { IntegrationTypesModule } from './integration-types/integration-types.module';
import { IntegrationInstancesModule } from './integration-instances/integration-instances.module';
import { ClientChannelConfigsModule } from './client-channel-configs/client-channel-configs.module';
import { CustomersModule } from './customers/customers.module';
import { ConversationsModule } from './conversations/conversations.module';
import { MessagesModule } from './messages/messages.module';
import { ToolResolutionModule } from './tool-resolution/tool-resolution.module';
import { SeedModule } from './database/seeds/seed.module';
import { AgentRatesModule } from './agent-rates/agent-rates.module';
import { WorkloadUsageModule } from './workload-usage/workload-usage.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        uri: configService.get<string>('MONGODB_URI') || 'mongodb://localhost:27017/agent_marketplace',
      }),
    }),
    LoggerModule,
    ChannelsModule,
    AgentsModule,
    AgentRatesModule,
    IntegrationTypesModule,
    IntegrationInstancesModule,
    ClientChannelConfigsModule,
    CustomersModule,
    ConversationsModule,
    MessagesModule,
    ToolResolutionModule,
    SeedModule,
    WorkloadUsageModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
