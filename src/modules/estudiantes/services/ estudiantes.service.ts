import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Estudiante } from '../entities/estudiante.entity';
import { Repository } from 'typeorm';
import { CreateEstudianteDto } from '../dto/estudiante.dto';
import { Etnia } from '../entities/etnia.entity';
import { Sexo } from '../entities/sexo.entity';
import { UpdateEstudianteDto } from '../dto/estudiante.dto';

@Injectable()
export class EstudiantesService {
  constructor(
    @InjectRepository(Estudiante)
    private readonly estudianteRepo: Repository<Estudiante>,
  ) { }

  getAll() {
    return this.estudianteRepo.find({
      relations: {
        sexo: true,
        etnia: true,
      },
    });
  }

  getOne(id: number) {
    return this.estudianteRepo.findOne({
      where: { id },
      relations: {
        sexo: true,
        etnia: true,
      },
    });
  }

  async create(estudianteDto: CreateEstudianteDto) {
    try {
      const estudiante = this.estudianteRepo.create({
        nombres: estudianteDto.nombres,
        paterno: estudianteDto.paterno,
        materno: estudianteDto.materno,
        direccion: estudianteDto.direccion,
        sexo: { id: estudianteDto.sexo_id } as Sexo,
        etnia: { id: estudianteDto.etnia_id } as Etnia,
      });

      return await this.estudianteRepo.save(estudiante);
    } catch (error) {
      console.log(error);
    }
  }

  async update(id: number, estudianteDto: UpdateEstudianteDto) {
    const estudiante = await this.estudianteRepo.findOne({
      where: { id },
      relations: {
        sexo: true,
        etnia: true,
      },
    });

    if (!estudiante) {
      throw new NotFoundException(`No se encontro el estudiante con id ${id}`);
    }

    if (estudianteDto.nombres !== undefined) {
      estudiante.nombres = estudianteDto.nombres;
    }
    if (estudianteDto.paterno !== undefined) {
      estudiante.paterno = estudianteDto.paterno;
    }
    if (estudianteDto.materno !== undefined) {
      estudiante.materno = estudianteDto.materno;
    }
    if (estudianteDto.direccion !== undefined) {
      estudiante.direccion = estudianteDto.direccion;
    }
    if (estudianteDto.sexo_id !== undefined) {
      estudiante.sexo = { id: estudianteDto.sexo_id } as Sexo;
    }
    if (estudianteDto.etnia_id !== undefined) {
      estudiante.etnia = { id: estudianteDto.etnia_id } as Etnia;
    }

    await this.estudianteRepo.save(estudiante);

    return this.getOne(id);
  }

  async remove(id: number) {
    const estudiante = await this.estudianteRepo.findOne({ where: { id } });

    if (!estudiante) {
      throw new NotFoundException(`No se encontro el estudiante con id ${id}`);
    }

    await this.estudianteRepo.remove(estudiante);

    return { id };
  }
}
