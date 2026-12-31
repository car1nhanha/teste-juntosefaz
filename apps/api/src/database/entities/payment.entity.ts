import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  type Relation,
} from 'typeorm';
import { Status } from '../enums/status.enum.js';
import { Order } from './order.entity.js';

@Entity('payments')
export class Payment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'order_id', type: 'uuid', unique: true })
  orderId: string;

  @OneToOne(() => Order, (order) => order.payment, {
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'order_id' })
  order: Relation<Order>;

  @Column({
    name: 'external_id',
    type: 'varchar',
    nullable: true,
    unique: true,
  })
  externalId: string | null;

  @Column({
    type: 'enum',
    enum: Status,
    enumName: 'status',
    default: Status.PENDING,
  })
  status: Status;

  @Column({ name: 'pix_code', type: 'text', nullable: true })
  pixCode: string | null;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' })
  updatedAt: Date;
}
