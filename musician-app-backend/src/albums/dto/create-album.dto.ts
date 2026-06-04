import { IsString, IsOptional, IsNumber, MaxLength } from 'class-validator';

export class CreateAlbumDto {
  @IsString()
  @MaxLength(200)
  title: string;

  @IsOptional()
  @IsNumber()
  releaseYear?: number;

  @IsOptional()
  @IsNumber()
  tracksCount?: number;

  @IsNumber()
  musicianId: number;
}
