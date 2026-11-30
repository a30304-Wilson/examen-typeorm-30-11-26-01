import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { Sesion } from '../sesion/sesion.entity';
import { IncidenciaMedida } from 'src/incidencia-medida/incidencia-medida.entity';

@Entity({name: 'INCIDENCIA'})
export class Incidencia {
    @PrimaryGeneratedColumn({name: 'ID'})
    id!: number;

    @Column({name: 'DESCRIPCION', type: 'varchar', length: 120})
    descripcion!: string;

    @Column({name: 'PRIORIDAD', type: 'integer'})
    prioridad!: number;

    @ManyToOne(() => Sesion, sesion => sesion.incidencias)
    @JoinColumn({name: 'ID_SESION'})
    sesion!: Sesion;

    @OneToMany(() => IncidenciaMedida, incidenciaMedida => incidenciaMedida.incidencia)
    incidenciaMedida!: IncidenciaMedida[];
}