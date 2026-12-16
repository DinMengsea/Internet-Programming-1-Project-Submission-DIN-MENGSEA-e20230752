
import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { PrismaService } from '../../prisma/prisma.service.js';
import { CreateApplicationDto } from './dto/create-application.dto.js';
import { UpdateApplicationDto } from './dto/update-application.dto.js';
import { Prisma } from '../../generated/prisma/client.js';

@Injectable()
export class ApplicationsService {
  constructor(private readonly prisma: PrismaService) {}

  // GET /applications
  async findAll() {
    return this.prisma.application.findMany({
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
      orderBy: {
        id: 'desc',
      },
    });
  }


  // GET /applications/:id
  async findOne(id: string) {
    const application = await this.prisma.application.findUnique({
      where: { id },
      include: {
        user: true,
        opportunity: true,
      },
    });

    if (!application) {
      throw new NotFoundException(`Application with ID ${id} not found`);
    }

    return application;
  }

  // POST /applications


  async create(dto: CreateApplicationDto) {
    try {
      return await this.prisma.application.create({
        data: {
          userId: dto.userId,
          opportunityId: dto.opportunityId,
          motivation: dto.motivation,
          status: 'DRAFT',
        },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException(
          'You have already applied for this opportunity',
        );
      }

      throw error;
    }
  }


  // PUT /applications/:id

  async update(id: string, dto: UpdateApplicationDto) {
    await this.findOne(id);

    return this.prisma.application.update({
      where: { id },
      data: {
        ...(dto.motivation !== undefined && {
          motivation: dto.motivation,
        }),
        ...(dto.status !== undefined && {
          status: dto.status as any,
          ...(dto.status === 'SUBMITTED' && {
            submittedAt: new Date(),
          }),
        }),
      },
    });
  }


  // DELETE /applications/:id
  async remove(id: string) {
    await this.findOne(id);

    return this.prisma.application.delete({
      where: { id },
    });
  }
}
