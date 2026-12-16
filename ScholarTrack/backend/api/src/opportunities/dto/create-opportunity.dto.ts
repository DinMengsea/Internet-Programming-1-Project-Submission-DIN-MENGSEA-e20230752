
import {
  IsString,
  IsNotEmpty,
  IsIn,
  IsDateString,
  IsArray,
  ArrayNotEmpty,
  MaxLength,
} from 'class-validator';

export class CreateOpportunityDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  title: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  provider: string;

  @IsIn([
    'Scholarship',
    'Competition',
    'Fellowship',
    'Internship',
    'Research',
  ])
  category: string;

  @IsString()
  @IsNotEmpty()
  country: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(5000)
  description: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(500)
  funding: string;

  @IsIn(['Fully Funded', 'Partially Funded', 'Award'])
  fundingType: string;

  @IsDateString()
  deadline: string;

  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  studyLevel: string[];

  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  fieldOfStudy: string[];

  @IsString()
  @IsNotEmpty()
  imageUrl: string;

  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  eligibility: string[];

  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  benefits: string[];
}
