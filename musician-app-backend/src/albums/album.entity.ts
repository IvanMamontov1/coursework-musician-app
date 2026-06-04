import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Musician } from '../musicians/musician.entity';

@Entity('albums')
export class Album {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 200 })
  title: string;

  @Column({ nullable: true })
  releaseYear: number;

  @Column({ nullable: true })
  tracksCount: number;

  @Column()
  musicianId: number;

  @ManyToOne(() => Musician, (m) => m.albums, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'musicianId' })
  musician: Musician;
}
