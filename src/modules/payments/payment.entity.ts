import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { PAYMENT_STATUS } from './enums/payment-status.enum.js';
import { Booking } from '../bookings/booking.entity.js';

@Entity()
export class Payment {
  @PrimaryGeneratedColumn({ name: 'id' })
    id: number;

  @ManyToOne((): typeof Booking => Booking, { nullable: false })
  @JoinColumn({ name: 'booking_id' })
    booking: Booking;

  @Column({ name: 'amount_in_cent', nullable: false })
    amountInCent: number;
  @Column({ name: 'status', nullable: false, type: 'enum', enum: PAYMENT_STATUS })
    status: PAYMENT_STATUS;
  @Column({ name: 'paid_at', nullable: true })
    paidAt: Date;
}