import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Incidencia } from '../incidencia/incidencia.entity';

@Entity({name: 'SESION'})
export class Sesion {
    @PrimaryGeneratedColumn({name: 'ID'})
    id!: number;

    @Column({name: 'NOMBRE', type: 'varchar', length: 120})
    nombre!: string;

    @Column({name: 'PLAZAS', type: 'integer'})
    plazas!: number;

    @OneToMany(() => Incidencia, incidencia => incidencia.sesion)
    incidencias!: Incidencia[];
}