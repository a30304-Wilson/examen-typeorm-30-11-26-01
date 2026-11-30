import { Entity, PrimaryColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Incidencia } from 'src/incidencia/incidencia.entity';
import { MedidaCorrectiva } from 'src/medida-correctiva/medida-correctiva.entity';

@Entity({name:'INCIDENCIA_MEDIDA'})
export class IncidenciaMedida {
    @PrimaryColumn({name: 'ID_INCIDENCIA', type: 'integer'})
    incidenciaId!: number;

    @PrimaryColumn({name: 'ID_MEDIDA', type: 'integer'})
    medidaId!: number;

    @Column({name: 'ESTADO', type: 'varchar', length: 120})
    estado!: string;

    @ManyToOne(() => Incidencia, {onDelete: 'RESTRICT'})
    @JoinColumn({name: 'ID_INCIDENCIA'})
    incidencia!: Incidencia;

    @ManyToOne(() => MedidaCorrectiva, {onDelete: 'RESTRICT'})
    @JoinColumn({name: 'ID_MEDIDA_CORRECTIVA'})
    medidaCorrectiva!: MedidaCorrectiva;
    
}