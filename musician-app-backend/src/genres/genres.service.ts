import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Genre } from './genre.entity';
import { CreateGenreDto } from './dto/create-genre.dto';

@Injectable()
export class GenresService {
  constructor(
    @InjectRepository(Genre)
    private repo: Repository<Genre>,
  ) {}

  findAll(): Promise<Genre[]> {
    return this.repo.find({ order: { name: 'ASC' } });
  }

  async findOne(id: number): Promise<Genre> {
    const genre = await this.repo.findOne({ where: { id } });
    if (!genre) throw new NotFoundException(`Жанр с id=${id} не найден`);
    return genre;
  }

  create(dto: CreateGenreDto): Promise<Genre> {
    const genre = this.repo.create(dto);
    return this.repo.save(genre);
  }

  async remove(id: number): Promise<void> {
    const genre = await this.findOne(id);
    await this.repo.remove(genre);
  }
}
