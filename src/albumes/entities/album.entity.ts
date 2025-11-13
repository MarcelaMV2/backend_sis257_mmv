import { Artista } from 'src/artistas/entities/artista.entity';
import { Cancion } from 'src/canciones/entities/cancion.entity';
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

@Entity('albumes') //nombre como se creara la tabla en la base de datos
export class Album {
  //nombre que se tiene en programacion orientada a objetos
  @PrimaryGeneratedColumn('identity')
  id: number;

  @Column('integer', { name: 'id_artista' }) //id_artista es el campo con el que se creara con ese nombre
  idArtista: number; //con este nombre estara creada en Programacion orientada a objetos

  @Column('varchar', { length: 50 })
  nombre: string;

  @Column('date', { name: 'fecha_lanzamiento' })
  fechaLanzamiento: Date;

  @CreateDateColumn({ name: 'fecha_creacion' })
  fechaCreacion: Date;

  @UpdateDateColumn({ name: 'fecha_modificacion' })
  fechaModificacion: Date;

  @DeleteDateColumn({ name: 'fecha_eliminacion' })
  fechaEliminacion: Date;

  //necesitamos saber quien es su artista
  @ManyToOne(() => Artista, artista => artista.albumes)
  @JoinColumn({ name: 'id_artista', referencedColumnName: 'id' }) //se pone el join en la entidad que recibe la llave foranea
  artista: Artista;

  @OneToMany(() => Cancion, cancion => cancion.album)
  canciones: Cancion[];
}
