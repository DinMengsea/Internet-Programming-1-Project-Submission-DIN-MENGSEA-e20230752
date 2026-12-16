
import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
} from '@nestjs/common';

import { SavedOpportunitiesService } from './saved-opportunities.service.js';
import { CreateSavedOpportunityDto } from './dto/create-saved-opportunity.dto.js';

@Controller('saved-opportunities')
export class SavedOpportunitiesController {
  constructor(
    private readonly savedOpportunitiesService: SavedOpportunitiesService,
  ) {}

  // GET /saved-opportunities
  @Get()
  findAll() {
    return this.savedOpportunitiesService.findAll();
  }

  // POST /saved-opportunities
  @Post()
  create(@Body() dto: CreateSavedOpportunityDto) {
    return this.savedOpportunitiesService.create(dto);
  }

  // DELETE /saved-opportunities/:id
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.savedOpportunitiesService.remove(id);
  }
}
