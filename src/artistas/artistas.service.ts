import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateArtistaDto } from './dto/create-artista.dto';
import { UpdateArtistaDto } from './dto/update-artista.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Artista } from './entities/artista.entity';

@Injectable()
export class ArtistasService {
  constructor(@InjectRepository(Artista) private artistasRepository: Repository<Artista>) {}

  async create(createArtistaDto: CreateArtistaDto): Promise<Artista> {
    let artista = await this.artistasRepository.findOneBy({
      nombre: createArtistaDto.nombre.trim(),
      nacionalidad: createArtistaDto.nacionalidad.trim(),
      fotografia: createArtistaDto.fotografia.trim(),
    });
    //verificamos que el artista no exista, asi realizamos el registro de un dato que no se repita
    if (artista) throw new ConflictException('El artista ya existe');

    artista = new Artista();
    Object.assign(artista, createArtistaDto);

    return this.artistasRepository.save(artista);
  }

  findAll() {
    //return `This action returns all artistas`;
    return this.artistasRepository.find({ order: { nombre: 'ASC' } });
  }
  //para buscar a un artista
  async findOne(id: number): Promise<Artista> {
    const artista = await this.artistasRepository.findOneBy({ id }); // nose puede agregar igual id: id
    if (!artista) throw new NotFoundException('El artista no existe');

    return artista;
  }

  async update(id: number, updateArtistaDto: UpdateArtistaDto): Promise<Artista> {
    const artista = await this.findOne(id); //estamos heredando la funcion de arriba en caso de que no encuentre en la base de datos me saldra el error
    Object.assign(artista, updateArtistaDto); // en aqui recupera la opcion de DTO
    return this.artistasRepository.save(artista);
  }

  async remove(id: number): Promise<Artista> {
    const artista = await this.findOne(id); //nuevamente heredamos la funcion de buscar un deteerminado artista
    return this.artistasRepository.softRemove(artista); //le mandamos a softRemove el artista que queremos eliminar
  }
}
