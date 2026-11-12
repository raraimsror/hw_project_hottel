import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { ROOM_TYPE } from './enums/room-type.enum.js';

@Entity()
export class ROOM {
  @PrimaryGeneratedColumn({ name: 'id' })
    id: number;
  @Column({ name: 'number', nullable: false, unique: true })
    number: string;
  @Column({ name: 'floor', nullable: false })
    floor: number;
  @Column({ name: 'type', nullable: false, type: 'enum', enum: ROOM_TYPE })
    type: ROOM_TYPE;
  @Column({ name: 'price_per_night', nullable: false })
    pricePerNight: number;
}