import { Test, TestingModule } from '@nestjs/testing';
import { ListasReproduccionService } from './listas_reproduccion.service';

describe('ListasReproduccionService', () => {
  let service: ListasReproduccionService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ListasReproduccionService],
    }).compile();

    service = module.get<ListasReproduccionService>(ListasReproduccionService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
