import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsDateString, IsDefined, IsInt, IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateAlbumDto {
  @ApiProperty()
  @IsDefined({ message: 'El id debe estar definido' })
  @IsInt({ message: 'El campo id del artista debe de ser numerico' })
  idArtista: number;

  @ApiProperty()
  @IsNotEmpty({ message: 'El campo nombre no debe de estar vacio' })
  @IsString({ message: 'El campo nombre debe de ser de tipo cadena' })
  @MaxLength(60, { message: 'El campo nombre no debe de exceder 60 caracteres' })
  @Transform(({ value }): string | undefined => (typeof value === 'string' ? value.trim() : value))
  nombre: string;

  @ApiProperty()
  @IsDefined({ message: 'El campo fecha debe de estar definido' })
  @IsDateString({}, { message: 'El campo fecha debe de ser una fecha valida' })
  fechaLanzamiento: Date;
}
