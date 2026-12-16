
import { Module } from '@nestjs/common';
import { SavedOpportunitiesController } from './saved-opportunities.controller.js';
import { SavedOpportunitiesService } from './saved-opportunities.service.js';

@Module({
  controllers: [SavedOpportunitiesController],
  providers: [SavedOpportunitiesService],
})
export class SavedOpportunitiesModule {}
