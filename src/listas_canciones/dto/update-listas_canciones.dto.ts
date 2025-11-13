//import { PartialType } from '@nestjs/mapped-types';
import { PartialType } from '@nestjs/swagger';
import { CreateListasCancionesDto } from './create-listas_canciones.dto';

export class UpdateListasCancionesDto extends PartialType(CreateListasCancionesDto) {}
