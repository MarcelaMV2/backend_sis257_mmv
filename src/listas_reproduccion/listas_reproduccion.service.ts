import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateListasReproduccionDto } from './dto/create-listas_reproduccion.dto';
import { UpdateListasReproduccionDto } from './dto/update-listas_reproduccion.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { ListasReproduccion } from './entities/listas_reproduccion.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ListasReproduccionService {
  constructor(
    @InjectRepository(ListasReproduccion)
    private listasReproduccionRepository: Repository<ListasReproduccion>,
  ) {}

  async create(
    createListasReproduccionDto: CreateListasReproduccionDto,
  ): Promise<ListasReproduccion> {
    let listasReproduccion = await this.listasReproduccionRepository.findOneBy({
      nombre: createListasReproduccionDto.nombre,
      idUsuario: createListasReproduccionDto.idUsuario,
    });
    if (listasReproduccion)
      throw new ConflictException('La lista de reproducción ya existe para este usuario');

    listasReproduccion = new ListasReproduccion();
    Object.assign(listasReproduccion, createListasReproduccionDto);

    return this.listasReproduccionRepository.save(listasReproduccion);
  }

  async findAll(): Promise<ListasReproduccion[]> {
    return this.listasReproduccionRepository.find({
      relations: { usuario: true },
      select: {
        id: true,
        nombre: true,
        usuario: { id: true, usuario: true },
      },
      order: { nombre: 'ASC' },
    });
  }

  async findOne(id: number): Promise<ListasReproduccion> {
    const lista = await this.listasReproduccionRepository.findOne({
      where: { id },
      relations: { usuario: true },
    });
    if (!lista) throw new NotFoundException('La lista de reproducción no existe');
    return lista;
  }

  async update(
    id: number,
    updateListasReproduccionDto: UpdateListasReproduccionDto,
  ): Promise<ListasReproduccion> {
    const lista = await this.findOne(id);
    Object.assign(lista, updateListasReproduccionDto);
    return this.listasReproduccionRepository.save(lista);
  }

  async remove(id: number): Promise<ListasReproduccion> {
    const lista = await this.findOne(id);
    return this.listasReproduccionRepository.softRemove(lista);
  }
}
