
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service.js';
import { CreateOpportunityDto } from './dto/create-opportunity.dto.js';
import { UpdateOpportunityDto } from './dto/update-opportunity.dto.js';

@Injectable()
export class OpportunitiesService {
  constructor(private readonly prisma: PrismaService) {}

  // GET /opportunities
  async findAll(filters: {
    category?: string;
    country?: string;
    search?: string;
  }) {
    return this.prisma.opportunity.findMany({
      where: {
        ...(filters.category && {
          category: filters.category.toUpperCase() as any,
        }),
        ...(filters.country && {
          country: {
            contains: filters.country,
            mode: 'insensitive',
          },
        }),
        ...(filters.search && {
          OR: [
            { title: { contains: filters.search, mode: 'insensitive' } },
            { provider: { contains: filters.search, mode: 'insensitive' } },
            { description: { contains: filters.search, mode: 'insensitive' } },
          ],
        }),
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  // GET /opportunities/:id
  async findOne(id: string) {
    const opportunity = await this.prisma.opportunity.findUnique({
      where: { id },
    });

    if (!opportunity) {
      throw new NotFoundException(`Opportunity with ID ${id} not found`);
    }

    return opportunity;
  }

  // POST /opportunities
  async create(dto: CreateOpportunityDto) {
    return this.prisma.opportunity.create({
      data: {
        ...dto,
        deadline: new Date(dto.deadline),
        category: dto.category.toUpperCase() as any,
        fundingType: dto.fundingType.toUpperCase().replace(/ /g, '_') as any,
      },
    });
  }

  // PUT /opportunities/:id
  async update(id: string, dto: UpdateOpportunityDto) {
    await this.findOne(id);

    const data: any = { ...dto };

    if (dto.deadline) {
      data.deadline = new Date(dto.deadline);
    }

    if (dto.category) {
      data.category = dto.category.toUpperCase();
    }

    if (dto.fundingType) {
      data.fundingType = dto.fundingType.toUpperCase().replace(/ /g, '_');
    }

    return this.prisma.opportunity.update({
      where: { id },
      data,
    });
  }

  // DELETE /opportunities/:id
  async remove(id: string) {
    await this.findOne(id);

    return this.prisma.opportunity.delete({
      where: { id },
    });
  }
}
