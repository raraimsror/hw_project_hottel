import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { BOOKING_STATUS } from './enums/booking-status.enum.js';
import { User } from '../users/user.entity.js';
import { ROOM } from '../rooms/room.entity.js';

@Entity()
export class Booking {
  @PrimaryGeneratedColumn({ name: 'id' })
    id: number;

  @ManyToOne((): typeof User => User, { nullable: false })
  @JoinColumn({ name: 'guest_id' })
    guest: User;

  @ManyToOne((): typeof ROOM => ROOM, { nullable: false })
  @JoinColumn({ name: 'room_id' })
    room: ROOM;

  @Column({ name: 'check_in', nullable: false })
    checkIn: Date;
  @Column({ name: 'check_out', nullable: false })
    checkOut: Date;
  @Column({ name: 'guests_count', nullable: false })
    guestsCount: number;
  @Column({ name: 'total_price', nullable: false })
    totalPrice: number;
  @Column({ name: 'status', nullable: false, type: 'enum', enum: BOOKING_STATUS })
    status: BOOKING_STATUS;
}