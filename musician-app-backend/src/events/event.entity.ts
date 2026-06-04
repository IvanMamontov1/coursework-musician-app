import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Musician } from '../musicians/musician.entity';

@Entity('events')
export class Event {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 200 })
  title: string;

  @Column({ type: 'date' })
  eventDate: string;

  @Column({ length: 200, nullable: true })
  venue: string;

  @Column({ length: 100, nullable: true })
  city: string;

  @Column()
  musicianId: number;

  @ManyToOne(() => Musician, (m) => m.events, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'musicianId' })
  musician: Musician;
}
