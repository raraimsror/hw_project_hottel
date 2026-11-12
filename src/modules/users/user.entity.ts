import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { ROLE } from './enums/role.enum.js';

@Entity()
export class User {
  @PrimaryGeneratedColumn({ name: 'id' })
    id: number;
  @Column({ name: 'full_name', nullable: false })
    fullName: string;
  @Column({ name: 'email', nullable: false, unique: true })
    email: string;
  @Column({ name: 'phone', nullable: true })
    phone: string;
  @Column({ name: 'role', nullable: false, type: 'enum', enum: ROLE })
    role: ROLE;
}