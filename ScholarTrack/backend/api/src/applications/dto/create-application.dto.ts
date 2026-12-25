import {
  IsString,
  IsUUID,
  IsOptional,
  MaxLength,
  IsNotEmpty,
} from 'class-validator'

export class CreateApplicationDto {
  @IsUUID()
  userId: string

  @IsString()
  @IsNotEmpty()
  opportunityId: string

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  motivation?: string
}