//import { PartialType } from '@nestjs/mapped-types';
import { PartialType } from '@nestjs/swagger';
import { CreateListasReproduccionDto } from './create-listas_reproduccion.dto';

export class UpdateListasReproduccionDto extends PartialType(CreateListasReproduccionDto) {}
