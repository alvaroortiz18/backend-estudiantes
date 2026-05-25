import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('estudiantes.etnia')
export class Etnia {
    @PrimaryGeneratedColumn('increment')
    id: number;

    @Column({ type: 'varchar', length: 50, nullable: false })
    descripcion: string;
}