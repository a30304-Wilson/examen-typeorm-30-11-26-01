import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

import { Sesion } from 'src/sesion/sesion.entity';
import { Incidencia } from 'src/incidencia/incidencia.entity';

@Injectable()
export class ModificarPrioridadService {
    constructor(
        @InjectRepository(Incidencia)
        private readonly incidenciaRepository: Repository<Incidencia>
    ) {}

    async cambiarPrioridad(incidenciaId: number, prioridad: number) {
        await this.incidenciaRepository.update(incidenciaId, {prioridad})
    }
}
