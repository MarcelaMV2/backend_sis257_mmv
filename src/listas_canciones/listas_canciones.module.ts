import { Module } from '@nestjs/common';
import { ListasCancionesService } from './listas_canciones.service';
import { ListasCancionesController } from './listas_canciones.controller';
import { ListasCanciones } from './entities/listas_canciones.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([ListasCanciones])],
  controllers: [ListasCancionesController],
  providers: [ListasCancionesService],
})
export class ListasCancionesModule {}
