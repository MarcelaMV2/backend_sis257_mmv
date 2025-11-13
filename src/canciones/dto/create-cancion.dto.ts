import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsDefined, IsInt, IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateCancionDto {
  @ApiProperty()
  @IsDefined({ message: 'El id Album debe estar definido' })
  @IsInt({ message: 'El campo id del Album debe de ser numerico' })
  idAlbum: number;

  @ApiProperty()
  @IsDefined({ message: 'El id Genero debe estar definido' })
  @IsInt({ message: 'El campo id del Genero debe de ser numerico' })
  idGenero: number;

  @ApiProperty()
  @IsNotEmpty({ message: 'El campo nombre no debe de estar vacio' })
  @IsString({ message: 'El campo nombre debe de ser de tipo cadena' })
  @MaxLength(60, { message: 'El campo nombre no debe de exceder 60 caracteres' })
  @Transform(({ value }): string | undefined => (typeof value === 'string' ? value.trim() : value))
  nombre: string;

  @ApiProperty()
  @IsNotEmpty({ message: 'El campo duracion no debe estar vacío' })
  @IsString({ message: 'El campo duracion debe ser de tip cadena' })
  @MaxLength(8, { message: 'El campo duracion no debe exceder los 8 caracteres' })
  @Transform(({ value }): string | undefined => (typeof value === 'string' ? value.trim() : value))
  duracion: number;

  @ApiProperty()
  @IsNotEmpty({ message: 'El campo tags no debe de estar vacio' })
  @IsString({ message: 'El campo tags debe de ser de tipo cadena' })
  @MaxLength(50, { message: 'El campo tags no debe de exceder 60 caracteres' })
  @Transform(({ value }): string | undefined => (typeof value === 'string' ? value.trim() : value))
  tags: string;

  @ApiProperty()
  @IsNotEmpty({ message: 'El url no debe de estar vacio' })
  @IsString({ message: 'El url debe de ser de tipo cadena' })
  @MaxLength(400, { message: 'El url no debe de exceder 400 caracteres' })
  @Transform(({ value }): string | undefined => (typeof value === 'string' ? value.trim() : value))
  url: string;
}
