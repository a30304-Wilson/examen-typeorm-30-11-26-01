import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";
import { resolve } from "node:path";
import { ProyeccionModule } from "./proyeccion/proyeccion.module";
import { SaludController } from "./salud.controller";
import { DarAltaModule } from './dar-alta/dar-alta.module';
import { ModificarPrioridadModule } from './modificar-prioridad/modificar-prioridad.module';
import { ListarIncidenciaPorSesionModule } from './listar-incidencia-por-sesion/listar-incidencia-por-sesion.module';
import { EliminarIncidenciaModule } from './eliminar-incidencia/eliminar-incidencia.module';
import { IncorporarMedidasCorrectivasModule } from './incorporar-medidas-correctivas/incorporar-medidas-correctivas.module';
import { GestionarMedidasIncidenciaModule } from './gestionar-medidas-incidencia/gestionar-medidas-incidencia.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: [resolve(__dirname, "../.env"), resolve(__dirname, "../.env.example")],
    }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: "postgres",
        host: config.getOrThrow<string>("DB_HOST"),
        port: Number(config.getOrThrow<string>("DB_PORT")),
        username: config.getOrThrow<string>("DB_USER"),
        password: config.getOrThrow<string>("DB_PASSWORD"),
        database: config.getOrThrow<string>("DB_NAME"),
        autoLoadEntities: true,
        synchronize: true,
      }),
    }),
    ProyeccionModule,
    DarAltaModule,
    ModificarPrioridadModule,
    ListarIncidenciaPorSesionModule,
    EliminarIncidenciaModule,
    IncorporarMedidasCorrectivasModule,
    GestionarMedidasIncidenciaModule,
  ],
  controllers: [SaludController],
})
export class AppModule {}
