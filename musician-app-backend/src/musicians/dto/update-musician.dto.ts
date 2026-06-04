import {
  IsString,
  IsOptional,
  IsDateString,
  IsBoolean,
  IsArray,
  MaxLength,
} from 'class-validator';

export class UpdateMusicianDto {
  @IsOptional()
  @IsString()
  @MaxLength(200)
  name?: string;

  @IsOptional()
  @IsDateString()
  birthDate?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  country?: string;

  @IsOptional()
  @IsString()
  biography?: string;

  @IsOptional()
  @IsString()
  photoUrl?: string;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @IsOptional()
  @IsArray()
  genreIds?: number[];

  @IsOptional()
  @IsArray()
  instrumentIds?: number[];
}
