import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  ParseIntPipe,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AlbumsService } from './albums.service';
import { CreateAlbumDto } from './dto/create-album.dto';

@Controller('api/v1/albums')
export class AlbumsController {
  constructor(private readonly albumsService: AlbumsService) {}

  @Get()
  findAll(@Query('musicianId') musicianId?: string) {
    return this.albumsService.findAll(
      musicianId ? Number(musicianId) : undefined,
    );
  }

  @Post()
  @UseGuards(AuthGuard('jwt'))
  create(@Body() dto: CreateAlbumDto) {
    return this.albumsService.create(dto);
  }

  @Delete(':id')
  @UseGuards(AuthGuard('jwt'))
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.albumsService.remove(id);
  }
}
