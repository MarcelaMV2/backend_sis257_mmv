import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateListasCancionesDto } from './dto/create-listas_canciones.dto';
import { UpdateListasCancionesDto } from './dto/update-listas_canciones.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { ListasCanciones } from './entities/listas_canciones.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ListasCancionesService {
  constructor(
    @InjectRepository(ListasCanciones) private listasCancionRepository: Repository<ListasCanciones>,
  ) {}

  async create(createListasCancionDto: CreateListasCancionesDto): Promise<ListasCanciones> {
    let listaCancion = await this.listasCancionRepository.findOneBy({
      idListaReproduccion: createListasCancionDto.idListaReproduccion,
      idCancion: createListasCancionDto.idCancion,
    });
    if (listaCancion)
      throw new ConflictException('La canción ya está en esta lista de reproducción');

    listaCancion = new ListasCanciones();
    Object.assign(listaCancion, createListasCancionDto);
    return this.listasCancionRepository.save(listaCancion);
  }

  async findAll(): Promise<ListasCanciones[]> {
    return this.listasCancionRepository.find({
      relations: { listasReproduccion: true, canciones: true },
      select: {
        id: true,
        fecha: true,
        listasReproduccion: { id: true, nombre: true },
        canciones: { id: true, nombre: true },
      },
      order: { fecha: 'ASC' },
    });
  }

  async findOne(id: number): Promise<ListasCanciones> {
    const listaCancion = await this.listasCancionRepository.findOne({
      where: { id },
      relations: { listasReproduccion: true, canciones: true },
    });
    if (!listaCancion) throw new NotFoundException('La relación no existe');
    return listaCancion;
  }

  async update(
    id: number,
    updateListasCancionDto: UpdateListasCancionesDto,
  ): Promise<ListasCanciones> {
    const listaCancion = await this.findOne(id);
    Object.assign(listaCancion, updateListasCancionDto);
    return this.listasCancionRepository.save(listaCancion);
  }

  async remove(id: number): Promise<void> {
    const listaCancion = await this.findOne(id);
    await this.listasCancionRepository.remove(listaCancion);
  }
}
