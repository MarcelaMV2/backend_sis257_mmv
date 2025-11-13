import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateArtistaDto {
  @ApiProperty()
  //no puedo agregar un artista vacio
  @IsNotEmpty({ message: 'El campo nombre es obligatorio' })
  //que siempre se mande una cadena
  @IsString({ message: 'El camponombre es de tippo cadena' })
  @MaxLength(50, { message: 'El campo nombre no debe ser mayor a 50 caracteres' })
  //transform de classtransform
  @Transform(({ value }): string | undefined => (typeof value === 'string' ? value.trim() : value))
  readonly nombre: string;

  @ApiProperty()
  @IsNotEmpty({ message: 'El campo nacionalidad es obligatorio' })
  @IsString({ message: 'El campo nacionalidad es de tippo cadena' })
  @MaxLength(30, { message: 'El campo nacionalidad no debe ser mayor a 50 caracteres' })
  @Transform(({ value }): string | undefined => (typeof value === 'string' ? value.trim() : value))
  readonly nacionalidad: string;

  @ApiProperty()
  @IsNotEmpty({ message: 'El campo fotografia es obligatorio' })
  @IsString({ message: 'El campo fotografia es de tippo cadena' })
  @MaxLength(250, { message: 'El campo fotografia no debe ser mayor a 250 caracteres' })
  @Transform(({ value }): string | undefined => (typeof value === 'string' ? value.trim() : value))
  readonly fotografia: string;
}
