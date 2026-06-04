import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Musician } from './musician.entity';
import { Genre } from '../genres/genre.entity';
import { Instrument } from '../instruments/instrument.entity';
import { MusiciansController } from './musicians.controller';
import { MusiciansService } from './musicians.service';
import { ActivityLogsModule } from '../activity-logs/activity-logs.module';

@Module({
  imports: [TypeOrmModule.forFeature([Musician, Genre, Instrument]), ActivityLogsModule],
  controllers: [MusiciansController],
  providers: [MusiciansService],
})
export class MusiciansModule {}
