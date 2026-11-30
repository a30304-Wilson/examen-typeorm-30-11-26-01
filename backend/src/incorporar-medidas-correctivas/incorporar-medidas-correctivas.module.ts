import { Module } from '@nestjs/common';
import { IncorporarMedidasCorrectivasService } from './incorporar-medidas-correctivas.service';
import { IncorporarMedidasCorrectivasController } from './incorporar-medidas-correctivas.controller';

@Module({
  providers: [IncorporarMedidasCorrectivasService],
  controllers: [IncorporarMedidasCorrectivasController]
})
export class IncorporarMedidasCorrectivasModule {}
