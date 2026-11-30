import { Module } from '@nestjs/common';
import { ModificarPrioridadService } from './modificar-prioridad.service';
import { ModificarPrioridadController } from './modificar-prioridad.controller';

import { TypeOrmModule } from '@nestjs/typeorm';
import { Sesion } from 'src/sesion/sesion.entity';
import { Incidencia } from 'src/incidencia/incidencia.entity';
import { IncidenciaMedida } from 'src/incidencia-medida/incidencia-medida.entity';
import { MedidaCorrectiva } from 'src/medida-correctiva/medida-correctiva.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Sesion, Incidencia, IncidenciaMedida, MedidaCorrectiva])],
  providers: [ModificarPrioridadService],
  controllers: [ModificarPrioridadController]
})
export class ModificarPrioridadModule {}
