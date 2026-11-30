import { Module } from '@nestjs/common';
import { GestionarMedidasIncidenciaService } from './gestionar-medidas-incidencia.service';
import { GestionarMedidasIncidenciaController } from './gestionar-medidas-incidencia.controller';

@Module({
  providers: [GestionarMedidasIncidenciaService],
  controllers: [GestionarMedidasIncidenciaController]
})
export class GestionarMedidasIncidenciaModule {}
