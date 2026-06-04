import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { MusiciansModule } from './musicians/musicians.module';
import { GenresModule } from './genres/genres.module';
import { InstrumentsModule } from './instruments/instruments.module';
import { AlbumsModule } from './albums/albums.module';
import { EventsModule } from './events/events.module';
import { ActivityLogsModule } from './activity-logs/activity-logs.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'musician-app.db',
      autoLoadEntities: true,
      synchronize: true,
    }),
    AuthModule,
    MusiciansModule,
    GenresModule,
    InstrumentsModule,
    AlbumsModule,
    EventsModule,
    ActivityLogsModule,
  ],
})
export class AppModule {}
