import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { ListarIncidenciaPorSesionService } from './listar-incidencia-por-sesion.service';

@Controller()
export class ListarIncidenciaPorSesionController {
    constructor(
        private readonly service: ListarIncidenciaPorSesionService
    ) {}

    @Get('sesiones/:sesionId/incidencias')
    listarPorSesionController(
        @Param('sesionId', ParseIntPipe)
        sesionId: number
    ) {
        
    }
}
