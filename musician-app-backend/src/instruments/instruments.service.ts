import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Instrument } from './instrument.entity';
import { CreateInstrumentDto } from './dto/create-instrument.dto';

@Injectable()
export class InstrumentsService {
  constructor(
    @InjectRepository(Instrument)
    private repo: Repository<Instrument>,
  ) {}

  findAll(): Promise<Instrument[]> {
    return this.repo.find({ order: { name: 'ASC' } });
  }

  async findOne(id: number): Promise<Instrument> {
    const inst = await this.repo.findOne({ where: { id } });
    if (!inst) throw new NotFoundException(`Инструмент с id=${id} не найден`);
    return inst;
  }

  create(dto: CreateInstrumentDto): Promise<Instrument> {
    const inst = this.repo.create(dto);
    return this.repo.save(inst);
  }

  async remove(id: number): Promise<void> {
    const inst = await this.findOne(id);
    await this.repo.remove(inst);
  }
}
