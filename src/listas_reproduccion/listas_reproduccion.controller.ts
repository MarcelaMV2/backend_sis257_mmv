import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { ListasReproduccionService } from './listas_reproduccion.service';
import { CreateListasReproduccionDto } from './dto/create-listas_reproduccion.dto';
import { UpdateListasReproduccionDto } from './dto/update-listas_reproduccion.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { ApiBearerAuth } from '@nestjs/swagger';

@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('listas-reproduccion')
export class ListasReproduccionController {
  constructor(private readonly listasReproduccionService: ListasReproduccionService) {}

  @Post()
  create(@Body() createListasReproduccionDto: CreateListasReproduccionDto) {
    return this.listasReproduccionService.create(createListasReproduccionDto);
  }

  @Get()
  findAll() {
    return this.listasReproduccionService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.listasReproduccionService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateListasReproduccionDto: UpdateListasReproduccionDto,
  ) {
    return this.listasReproduccionService.update(+id, updateListasReproduccionDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.listasReproduccionService.remove(+id);
  }
}
