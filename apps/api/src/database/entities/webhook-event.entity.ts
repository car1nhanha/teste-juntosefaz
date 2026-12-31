import { Column, CreateDateColumn, Entity, PrimaryColumn } from 'typeorm';

@Entity('webhook_events')
export class WebhookEvent {
  @PrimaryColumn({ type: 'varchar' })
  id: string;

  @Column({ name: 'external_id', type: 'varchar' })
  externalId: string;

  @Column({ type: 'varchar' })
  status: string;

  @CreateDateColumn({ name: 'received_at', type: 'timestamptz' })
  receivedAt: Date;
}
