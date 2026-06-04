import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Album } from './album.entity';
import { CreateAlbumDto } from './dto/create-album.dto';

@Injectable()
export class AlbumsService {
  constructor(
    @InjectRepository(Album)
    private repo: Repository<Album>,
  ) {}

  findAll(musicianId?: number): Promise<Album[]> {
    const where: any = {};
    if (musicianId) where.musicianId = musicianId;
    return this.repo.find({ where, order: { releaseYear: 'DESC' } });
  }

  async findOne(id: number): Promise<Album> {
    const album = await this.repo.findOne({ where: { id } });
    if (!album) throw new NotFoundException(`Альбом с id=${id} не найден`);
    return album;
  }

  create(dto: CreateAlbumDto): Promise<Album> {
    const album = this.repo.create(dto);
    return this.repo.save(album);
  }

  async remove(id: number): Promise<void> {
    const album = await this.findOne(id);
    await this.repo.remove(album);
  }
}
