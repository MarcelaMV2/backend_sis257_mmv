import { Album } from 'src/albumes/entities/album.entity';
import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('artistas') //nombre con el que quiero que se agregue en la base de datos
export class Artista {
  //especificamos atributos de la clase
  @PrimaryGeneratedColumn('identity') //seleccionamos el que dice typeorm
  id: number;

  @Column('varchar', { length: 50 })
  nombre: string;

  @Column('varchar', { length: 30 })
  nacionalidad: string;

  @Column('varchar', { length: 250 })
  fotografia: string;

  @CreateDateColumn({ name: 'fecha_creacion' })
  fechaCreacion: Date;

  @UpdateDateColumn({ name: 'fecha_modificacion' })
  fechaModificacion: Date;

  @DeleteDateColumn({ name: 'fecha_eliminacion' })
  fechaEliminacion: Date;

  @OneToMany(() => Album, album => album.artista)
  albumes: Album[]; //un artista tiene muchos albumes por eso es un array de muchos albumes
}
