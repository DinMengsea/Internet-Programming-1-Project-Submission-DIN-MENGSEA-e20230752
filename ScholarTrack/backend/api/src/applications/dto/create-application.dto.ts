
import {
  IsString,
  IsUUID,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreateApplicationDto {
  @IsUUID()
  userId: string;

  @IsString()
  opportunityId: string;

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  motivation?: string;
}
