import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Etnia } from './etnia.entity';
import { Sexo } from './sexo.entity';

@Entity('estudiantes.estudiante')
export class Estudiante {
  @PrimaryGeneratedColumn('increment')
  id?: number;

  @Column({ type: 'varchar', nullable: false, length: 60 })
  nombres: string;

  @Column({ type: 'varchar', nullable: false, length: 30 })
  paterno: string;

  @Column({ type: 'varchar', nullable: true, length: 30 })
  materno: string;

  @ManyToOne(() => Sexo, { nullable: false })
  @JoinColumn({ name: 'sexo_id' })
  sexo: Sexo;

  @Column({ type: 'varchar', nullable: true, length: 200 })
  direccion: string;

  @ManyToOne(() => Etnia, { nullable: false })
  @JoinColumn({ name: 'etnia_id' })
  etnia: Etnia;

  @CreateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  updated_at: Date;
}
