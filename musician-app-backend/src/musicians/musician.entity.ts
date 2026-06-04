import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToMany,
  JoinTable,
  OneToMany,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Genre } from '../genres/genre.entity';
import { Instrument } from '../instruments/instrument.entity';
import { Album } from '../albums/album.entity';
import { Event } from '../events/event.entity';
import { User } from '../auth/user.entity';

@Entity('musicians')
export class Musician {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 200 })
  name: string;

  @Column({ type: 'date', nullable: true })
  birthDate: string;

  @Column({ length: 100, nullable: true })
  country: string;

  @Column({ type: 'text', nullable: true })
  biography: string;

  @Column({ length: 500, nullable: true })
  photoUrl: string;

  @Column({ default: true })
  isActive: boolean;

  @Column({ nullable: true })
  createdById: number;

  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: 'createdById' })
  createdBy: User;

  @ManyToMany(() => Genre, { eager: true })
  @JoinTable({
    name: 'musician_genres',
    joinColumn: { name: 'musicianId', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'genreId', referencedColumnName: 'id' },
  })
  genres: Genre[];

  @ManyToMany(() => Instrument, { eager: true })
  @JoinTable({
    name: 'musician_instruments',
    joinColumn: { name: 'musicianId', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'instrumentId', referencedColumnName: 'id' },
  })
  instruments: Instrument[];

  @OneToMany(() => Album, (a) => a.musician)
  albums: Album[];

  @OneToMany(() => Event, (e) => e.musician)
  events: Event[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
