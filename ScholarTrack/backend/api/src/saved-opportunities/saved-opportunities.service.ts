
import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';

import { Prisma } from '../../generated/prisma/client.js';
import { PrismaService } from '../../prisma/prisma.service.js';
import { CreateSavedOpportunityDto } from './dto/create-saved-opportunity.dto.js';

@Injectable()
export class SavedOpportunitiesService {
  constructor(private readonly prisma: PrismaService) {}

  // GET /saved-opportunities
  async findAll() {
    return this.prisma.savedOpportunity.findMany({
      include: {
        user: {
          select: {
            id: true,
            fullName: true,
            email: true,
          },
        },
        opportunity: true,
      },
    });
  }

  // POST /saved-opportunities
  async create(dto: CreateSavedOpportunityDto) {
    try {
      return await this.prisma.savedOpportunity.create({
        data: {
          userId: dto.userId,
          opportunityId: dto.opportunityId,
        },
        include: {
          opportunity: true,
        },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException(
          'This opportunity has already been saved',
        );
      }

      throw error;
    }
  }

  // DELETE /saved-opportunities/:id
  async remove(id: string) {
    const saved = await this.prisma.savedOpportunity.findUnique({
      where: { id },
    });

    if (!saved) {
      throw new NotFoundException(
        `Saved opportunity with ID ${id} not found`,
      );
    }

    return this.prisma.savedOpportunity.delete({
      where: { id },
    });
  }
}
