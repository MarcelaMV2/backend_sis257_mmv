import { Module } from '@nestjs/common';
import { ListasReproduccionService } from './listas_reproduccion.service';
import { ListasReproduccionController } from './listas_reproduccion.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ListasReproduccion } from './entities/listas_reproduccion.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ListasReproduccion])],
  controllers: [ListasReproduccionController],
  providers: [ListasReproduccionService],
})
export class ListasReproduccionModule {}
