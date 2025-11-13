import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateGeneroDto } from './dto/create-genero.dto';
import { UpdateGeneroDto } from './dto/update-genero.dto';
import { Genero } from './entities/genero.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class GenerosService {
  constructor(
    @InjectRepository(Genero)
    private generoRepository: Repository<Genero>,
  ) {}

  async create(createGeneroDto: CreateGeneroDto): Promise<Genero> {
    let genero = await this.generoRepository.findOneBy({
      descripcion: createGeneroDto.descripcion.trim(),
    });
    if (genero) throw new ConflictException('El genero ya existe');

    genero = new Genero();
    Object.assign(genero, createGeneroDto);

    return this.generoRepository.save(genero);
  }

  findAll() {
    return this.generoRepository.find({ order: { descripcion: 'ASC' } });
  }

  async findOne(id: number): Promise<Genero> {
    const genero = await this.generoRepository.findOneBy({ id });
    if (!genero) throw new NotFoundException('El genero no existe');

    return genero;
  }

  async update(id: number, updateGeneroDto: UpdateGeneroDto): Promise<Genero> {
    const genero = await this.findOne(id);
    Object.assign(genero, updateGeneroDto);
    return this.generoRepository.save(genero);
  }

  async remove(id: number): Promise<Genero> {
    const genero = await this.findOne(id);
    return this.generoRepository.softRemove(genero);
  }
}
