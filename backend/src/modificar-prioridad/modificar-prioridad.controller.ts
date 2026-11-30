import { Body, Controller, Param, ParseIntPipe, Patch } from '@nestjs/common';
import { ModificarPrioridadService } from './modificar-prioridad.service';

@Controller()
export class ModificarPrioridadController {
    constructor(
        private readonly service: ModificarPrioridadService
    ) {}

    @Patch('incidencias/:incidenciaId')
    cambiarPrioridad(
        @Param('incidenciaId', ParseIntPipe)
        incidenciaId,

        @Body()
        datos: { prioridad: number }
    ) {
        this.service.cambiarPrioridad(incidenciaId, datos.prioridad);
    }
}
