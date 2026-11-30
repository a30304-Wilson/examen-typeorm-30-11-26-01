import { Controller, Post, Body, Param, ParseIntPipe } from '@nestjs/common';
import { DarAltaService } from './dar-alta.service';

@Controller()
export class DarAltaController {
    constructor(
        private readonly service: DarAltaService
    ) {}

    @Post('sesiones')
    crearSesionController(
        @Body()
        datos: {
            nombre: string, 
            plazas: number
        }
    ) {
        return this.service.crearSesionService(datos.nombre, datos.plazas);
    }

    @Post('sesiones/:sesionId/incidencias')
    crearIncidenciasController(
        @Param('sesionId', ParseIntPipe)
        sesionId: number,

        @Body()
        datos: {
            descripcion: string, 
            prioridad: number
        }
    ) {
        return this.service.crearIncidenciaService(datos.descripcion, datos.prioridad, sesionId);
    }
}
