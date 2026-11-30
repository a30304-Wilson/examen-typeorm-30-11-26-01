import { Module } from '@nestjs/common';
import { EliminarIncidenciaService } from './eliminar-incidencia.service';
import { EliminarIncidenciaController } from './eliminar-incidencia.controller';

@Module({
  providers: [EliminarIncidenciaService],
  controllers: [EliminarIncidenciaController]
})
export class EliminarIncidenciaModule {}
