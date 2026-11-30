import { Module } from '@nestjs/common';
import { ListarIncidenciaPorSesionService } from './listar-incidencia-por-sesion.service';
import { ListarIncidenciaPorSesionController } from './listar-incidencia-por-sesion.controller';

import { TypeOrmModule } from '@nestjs/typeorm';
import { Sesion } from 'src/sesion/sesion.entity';
import { Incidencia } from 'src/incidencia/incidencia.entity';
import { IncidenciaMedida } from 'src/incidencia-medida/incidencia-medida.entity';
import { MedidaCorrectiva } from 'src/medida-correctiva/medida-correctiva.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Sesion, Incidencia, IncidenciaMedida, MedidaCorrectiva])],
  providers: [ListarIncidenciaPorSesionService],
  controllers: [ListarIncidenciaPorSesionController]
})
export class ListarIncidenciaPorSesionModule {}
