import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { IncidenciaMedida } from 'src/incidencia-medida/incidencia-medida.entity';

@Entity({name: 'MEDIDA_CORRECTIVA'})
export class MedidaCorrectiva {
    @PrimaryGeneratedColumn({name: 'ID'})
    id!: number;

    @Column({name: 'NOMBRE', type: 'varchar', length: 120})
    nombre!: string;

    @OneToMany(() => IncidenciaMedida, incidenciaMedida => incidenciaMedida.medidaCorrectiva)
    incidenciaMedida!: IncidenciaMedida[];
}