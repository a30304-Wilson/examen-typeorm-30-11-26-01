import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

import { Sesion } from 'src/sesion/sesion.entity';
import { Incidencia } from 'src/incidencia/incidencia.entity';

@Injectable()
export class DarAltaService {
    constructor(
        @InjectRepository(Sesion)
        private readonly sesionRepository: Repository<Sesion>,

        @InjectRepository(Incidencia)
        private readonly incidenciaRepository: Repository<Incidencia>,
    ) {}

    crearSesionService(nombre: string, plazas: number) {
        const sesion = this.sesionRepository.create({
            nombre,
            plazas
        });

        return this.sesionRepository.save(sesion);
    }

    crearIncidenciaService(descripcion: string, prioridad: number, sesionId: number) {
        const incidencia = this.incidenciaRepository.create({
            descripcion,
            prioridad,
            sesion: { id: sesionId }
        });

        return this.incidenciaRepository.save(incidencia);
    }
}
