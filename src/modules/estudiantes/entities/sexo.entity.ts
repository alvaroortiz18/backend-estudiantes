import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('estudiantes.sexo')
export class Sexo {
    @PrimaryGeneratedColumn('increment')
    id: number;

    @Column({ type: 'varchar', length: 30, nullable: false })
    descripcion: string;
}