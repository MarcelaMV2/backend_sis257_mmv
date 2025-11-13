import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { ListasCancionesService } from './listas_canciones.service';
import { CreateListasCancionesDto } from './dto/create-listas_canciones.dto';
import { UpdateListasCancionesDto } from './dto/update-listas_canciones.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { ApiBearerAuth } from '@nestjs/swagger';

@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('listas-canciones')
export class ListasCancionesController {
  constructor(private readonly listasCancionesService: ListasCancionesService) {}

  @Post()
  create(@Body() createListasCancioneDto: CreateListasCancionesDto) {
    return this.listasCancionesService.create(createListasCancioneDto);
  }

  @Get()
  findAll() {
    return this.listasCancionesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.listasCancionesService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateListasCancioneDto: UpdateListasCancionesDto) {
    return this.listasCancionesService.update(+id, updateListasCancioneDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.listasCancionesService.remove(+id);
  }
}
