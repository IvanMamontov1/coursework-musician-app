import { IsString, IsOptional, MaxLength } from 'class-validator';

export class CreateInstrumentDto {
  @IsString()
  @MaxLength(100)
  name: string;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  type?: string;
}
