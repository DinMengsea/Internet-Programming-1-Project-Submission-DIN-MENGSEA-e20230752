
import {
  IsString,
  IsOptional,
  IsIn,
  MaxLength,
} from 'class-validator';

export class UpdateApplicationDto {
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  motivation?: string;

  @IsOptional()
  @IsIn([
    'DRAFT',
    'SUBMITTED',
    'UNDER_REVIEW',
    'ACCEPTED',
    'REJECTED',
  ])
  status?: string;
}
