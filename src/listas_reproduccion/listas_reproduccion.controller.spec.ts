import { Test, TestingModule } from '@nestjs/testing';
import { ListasReproduccionController } from './listas_reproduccion.controller';
import { ListasReproduccionService } from './listas_reproduccion.service';

describe('ListasReproduccionController', () => {
  let controller: ListasReproduccionController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ListasReproduccionController],
      providers: [ListasReproduccionService],
    }).compile();

    controller = module.get<ListasReproduccionController>(ListasReproduccionController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
