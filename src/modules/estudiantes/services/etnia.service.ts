import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Etnia } from '../entities/etnia.entity';

@Injectable()
export class EtniaService {
  constructor(
    @InjectRepository(Etnia)
    private readonly etniaRepo: Repository<Etnia>,
  ) {}

  async getAll(): Promise<Etnia[]> {
    return this.etniaRepo.find({ order: { id: 'ASC' } });
  }
}
