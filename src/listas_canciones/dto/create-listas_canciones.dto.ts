import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsDefined, IsInt } from 'class-validator';

export class CreateListasCancionesDto {
  @ApiProperty()
  @IsDefined({ message: 'El id debe estar definido' })
  @IsInt({ message: 'El campo id de Lista Reproduccion debe de ser numerico' })
  idListaReproduccion: number;

  @ApiProperty()
  @IsDefined({ message: 'El id debe estar definido' })
  @IsInt({ message: 'El campo id del Cancion debe de ser numerico' })
  idCancion: number;

  @ApiProperty()
  @IsDefined({ message: 'El campo fecha debe de estar definido' })
  @IsDateString({}, { message: 'El campo fecha debe de ser una fecha valida' })
  fecha: Date;
}
