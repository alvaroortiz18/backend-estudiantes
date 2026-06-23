import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Sexo } from '../entities/sexo.entity';

@Injectable()
export class SexoService {
  constructor(
    @InjectRepository(Sexo)
    private readonly sexoRepo: Repository<Sexo>,
  ) {}

  async getAll(): Promise<Sexo[]> {
    return this.sexoRepo.find({ order: { id: 'ASC' } });
  }
}
