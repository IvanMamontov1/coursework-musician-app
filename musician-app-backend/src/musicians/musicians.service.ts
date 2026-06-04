import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Musician } from './musician.entity';
import { Genre } from '../genres/genre.entity';
import { Instrument } from '../instruments/instrument.entity';
import { CreateMusicianDto } from './dto/create-musician.dto';
import { UpdateMusicianDto } from './dto/update-musician.dto';
import { ActivityLogsService } from '../activity-logs/activity-logs.service';

@Injectable()
export class MusiciansService {
  constructor(
    @InjectRepository(Musician)
    private repo: Repository<Musician>,
    @InjectRepository(Genre)
    private genreRepo: Repository<Genre>,
    @InjectRepository(Instrument)
    private instrumentRepo: Repository<Instrument>,
    private logsService: ActivityLogsService,
  ) {}

  async findAll(genreId?: number, country?: string): Promise<Musician[]> {
    const qb = this.repo
      .createQueryBuilder('m')
      .leftJoinAndSelect('m.genres', 'g')
      .leftJoinAndSelect('m.instruments', 'i');

    if (genreId) {
      qb.andWhere('g.id = :gid', { gid: genreId });
    }
    if (country) {
      qb.andWhere('m.country = :country', { country });
    }

    return qb.orderBy('m.name').getMany();
  }

  async findOne(id: number): Promise<Musician> {
    const musician = await this.repo.findOne({
      where: { id },
      relations: ['genres', 'instruments', 'albums', 'events'],
    });
    if (!musician) {
      throw new NotFoundException(`Музыкант с id=${id} не найден`);
    }
    return musician;
  }

  async create(dto: CreateMusicianDto): Promise<Musician> {
    const musician = this.repo.create({
      name: dto.name,
      birthDate: dto.birthDate,
      country: dto.country,
      biography: dto.biography,
      photoUrl: dto.photoUrl,
      isActive: dto.isActive ?? true,
    });

    if (dto.genreIds?.length) {
      musician.genres = await this.genreRepo.findByIds(dto.genreIds);
    }
    if (dto.instrumentIds?.length) {
      musician.instruments = await this.instrumentRepo.findByIds(dto.instrumentIds);
    }

    const saved = await this.repo.save(musician);
    this.logsService.log('CREATE', 'musician', saved.id, `Создан музыкант: ${saved.name}`);
    return saved;
  }

  async update(id: number, dto: UpdateMusicianDto): Promise<Musician> {
    const musician = await this.findOne(id);

    if (dto.name !== undefined) musician.name = dto.name;
    if (dto.birthDate !== undefined) musician.birthDate = dto.birthDate;
    if (dto.country !== undefined) musician.country = dto.country;
    if (dto.biography !== undefined) musician.biography = dto.biography;
    if (dto.photoUrl !== undefined) musician.photoUrl = dto.photoUrl;
    if (dto.isActive !== undefined) musician.isActive = dto.isActive;

    if (dto.genreIds) {
      musician.genres = await this.genreRepo.findByIds(dto.genreIds);
    }
    if (dto.instrumentIds) {
      musician.instruments = await this.instrumentRepo.findByIds(dto.instrumentIds);
    }

    const saved = await this.repo.save(musician);
    this.logsService.log('UPDATE', 'musician', saved.id, `Обновлён музыкант: ${saved.name}`);
    return saved;
  }

  async remove(id: number): Promise<void> {
    const musician = await this.findOne(id);
    this.logsService.log('DELETE', 'musician', id, `Удалён музыкант: ${musician.name}`);
    await this.repo.remove(musician);
  }

  async search(q: string): Promise<Musician[]> {
    return this.repo
      .createQueryBuilder('m')
      .leftJoinAndSelect('m.genres', 'g')
      .leftJoinAndSelect('m.instruments', 'i')
      .where('m.name LIKE :q', { q: `%${q}%` })
      .orderBy('m.name')
      .getMany();
  }
}
