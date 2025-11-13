import { Album } from 'src/albumes/entities/album.entity';
import { Genero } from 'src/generos/entities/genero.entity';
import { ListasCanciones } from 'src/listas_canciones/entities/listas_canciones.entity';
import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('canciones')
export class Cancion {
  @PrimaryGeneratedColumn('identity')
  id: number;

  @Column('integer', { name: 'id_album' })
  idAlbum: number;

  @Column('integer', { name: 'id_genero' })
  idGenero: number;

  @Column('varchar', { length: 60 })
  nombre: string;

  @Column('varchar', { length: 8 })
  duracion: string;

  @Column('varchar', { length: 50 })
  tags: string;

  @Column('varchar', { length: 400 })
  url: string;

  @CreateDateColumn({ name: 'fecha_creacion' })
  fechaCreacion: Date;

  @UpdateDateColumn({ name: 'fecha_modificacion' })
  fechaModificacion: Date;

  @DeleteDateColumn({ name: 'fecha_eliminacion' })
  fechaEliminacion: Date;

  @ManyToOne(() => Album, album => album.canciones)
  @JoinColumn({ name: 'id_album', referencedColumnName: 'id' })
  album: Album;

  @ManyToOne(() => Genero, genero => genero.canciones)
  @JoinColumn({ name: 'id_genero', referencedColumnName: 'id' })
  genero: Genero;

  @OneToMany(() => ListasCanciones, listasCancion => listasCancion.canciones)
  listasCancion: ListasCanciones[];
}
