import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsDefined, IsInt, IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateListasReproduccionDto {
  @ApiProperty()
  @IsNotEmpty({ message: 'El campo nombre no debe de estar vacio' })
  @IsString({ message: 'El campo nombre debe de ser de tipo cadena' })
  @MaxLength(50, { message: 'El campo nombre no debe de exceder 50 caracteres' })
  @Transform(({ value }): string | undefined => (typeof value === 'string' ? value.trim() : value))
  nombre: string;

  @ApiProperty()
  @IsDefined({ message: 'El id debe estar definido' })
  @IsInt({ message: 'El campo id del usuario debe de ser numerico' })
  idUsuario: number;
}
