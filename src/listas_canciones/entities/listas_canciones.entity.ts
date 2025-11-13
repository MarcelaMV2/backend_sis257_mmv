import { Cancion } from 'src/canciones/entities/cancion.entity';
import { ListasReproduccion } from 'src/listas_reproduccion/entities/listas_reproduccion.entity';
import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('listas_canciones')
export class ListasCanciones {
  @PrimaryGeneratedColumn('identity')
  id: number;

  @Column('integer', { name: 'id_lista_reproduccion' })
  idListaReproduccion: number;

  @Column('integer', { name: 'id_cancion' })
  idCancion: number;

  @Column('date')
  fecha: Date;

  @CreateDateColumn({ name: 'fecha_creacion' })
  fechaCreacion: Date;

  @UpdateDateColumn({ name: 'fecha_modificacion' })
  fechaModificacion: Date;

  @DeleteDateColumn({ name: 'fecha_eliminacion' })
  fechaEliminacion: Date;

  @ManyToOne(() => ListasReproduccion, listasReproduccion => listasReproduccion.listasCancion)
  @JoinColumn({ name: 'id_lista_reproduccion', referencedColumnName: 'id' })
  listasReproduccion: ListasReproduccion;

  @ManyToOne(() => Cancion, canciones => canciones.listasCancion)
  @JoinColumn({ name: 'id_cancion', referencedColumnName: 'id' })
  canciones: Cancion;
}
