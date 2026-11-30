import { Module } from '@nestjs/common';
import { DarAltaService } from './dar-alta.service';
import { DarAltaController } from './dar-alta.controller';

import { TypeOrmModule } from '@nestjs/typeorm';
import { Sesion } from 'src/sesion/sesion.entity';
import { Incidencia } from 'src/incidencia/incidencia.entity';
import { IncidenciaMedida } from 'src/incidencia-medida/incidencia-medida.entity';
import { MedidaCorrectiva } from 'src/medida-correctiva/medida-correctiva.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Sesion, Incidencia, IncidenciaMedida, MedidaCorrectiva])],
  providers: [DarAltaService],
  controllers: [DarAltaController]
})
export class DarAltaModule {}
