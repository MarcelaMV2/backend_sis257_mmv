import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateGeneroDto {
  @ApiProperty()
  @IsNotEmpty({ message: 'La descripcion es obligatorio' })
  @IsString({ message: 'El campo debe de ser un tipo cadena' })
  @MaxLength(50, { message: 'La descripcion no debe de ser mayor a 100 letras' })
  readonly descripcion: string;
}
