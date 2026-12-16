
import { IsString, IsUUID } from 'class-validator';

export class CreateSavedOpportunityDto {
  @IsUUID()
  userId: string;

  @IsString()
  opportunityId: string;
}
