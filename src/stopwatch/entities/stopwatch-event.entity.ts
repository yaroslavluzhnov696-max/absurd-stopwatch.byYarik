import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('stopwatch_events')
export class StopwatchEvent {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('float')
  durationInSeconds: number;

  @Column({ type: 'varchar', length: 255 })
  verdict: string;

  @Column({ type: 'varchar', length: 100 })
  userId: string;

  @Column({ type: 'varchar', length: 50 })
  eventType: string;

  @CreateDateColumn()
  createdAt: Date;
}