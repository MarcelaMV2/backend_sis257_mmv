import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsBoolean,
  IsDefined,
  IsEmail,
  IsIn,
  IsNotEmpty,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreateUsuarioDto {
  @ApiProperty()
  @IsNotEmpty({ message: 'El campo usuario es obligatorio' })
  @IsString({ message: 'El campo usuario es de tippo cadena' })
  @MinLength(3, { message: 'El usuario debe tener al menos 3 caracteres' })
  @MaxLength(50, { message: 'El campo usuario no debe ser mayor a 15 caracteres' })
  @Transform(({ value }): string | undefined => (typeof value === 'string' ? value.trim() : value))
  readonly usuario: string;

  @ApiProperty()
  @IsNotEmpty({ message: 'El campo email es obligatorio' })
  @IsEmail({}, { message: 'El email no es válido' })
  @MaxLength(30, { message: 'El campo email no debe ser mayor a 30 caracteres' })
  @Transform(({ value }): string | undefined => (typeof value === 'string' ? value.trim() : value))
  readonly email: string;

  @ApiProperty()
  @IsNotEmpty({ message: 'El campo rol es obligatorio' })
  @IsString({ message: 'El campo rol es de tippo cadena' })
  @IsIn(['admin', 'cliente', 'editor'], { message: 'El rol debe ser admin, cliente o editor' })
  readonly rol: string;

  @ApiProperty()
  @IsDefined({ message: 'Elc ampo rol debe estar definido' })
  @IsBoolean({ message: 'el campo rol debe ser verdadero o falso' })
  readonly premium: boolean;
}
