import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ActivityLog } from './activity-log.entity';

@Injectable()
export class ActivityLogsService {
  constructor(
    @InjectRepository(ActivityLog)
    private repo: Repository<ActivityLog>,
  ) {}

  log(action: string, entity: string, entityId?: number, details?: string, userId?: number) {
    const entry = this.repo.create({ action, entity, entityId, details, userId });
    return this.repo.save(entry).catch(() => null); // silent fail
  }

  findAll() {
    return this.repo.find({ order: { createdAt: 'DESC' }, take: 100 });
  }
}
