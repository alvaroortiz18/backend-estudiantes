import { Body, Controller, ParseIntPipe } from '@nestjs/common';
import { EstudiantesService } from '../services/ estudiantes.service';
import { SexoService } from '../services/sexo.service';
import { EtniaService } from '../services/etnia.service';
import { CreateEstudianteDto } from '../dto/estudiante.dto';
import { MessagePattern, Payload } from '@nestjs/microservices';

@Controller('estudiantes')
export class EstudiantesController {
  constructor(
    private readonly estudianteService: EstudiantesService,
    private readonly sexoService: SexoService,
    private readonly etniaService: EtniaService,
  ) {}

  @MessagePattern({ cmd: 'get_all_student' })
  async getAll() {
    const rows = await this.estudianteService.getAll();

    const datos = {
      data: rows,
      count: rows.length,
    };

    return datos;
  }

  @MessagePattern({ cmd: 'get_one_student' })
  getOne(@Payload(ParseIntPipe) id: number) {
    return this.estudianteService.getOne(id);
  }

  @MessagePattern({ cmd: 'create_student' })
  async create(@Payload() estudianteDto: CreateEstudianteDto) {
    const estudiante = await this.estudianteService.create(estudianteDto);

    const datos = {
      data: estudiante,
      message: 'Registro agregado con exito',
    };

    return datos;
  }

  @MessagePattern({ cmd: 'remove_student' })
  remove(@Payload(ParseIntPipe) id: number, payload: CreateEstudianteDto) {
    return this.estudianteService.delete(id, payload);
  }

  @MessagePattern({ cmd: 'get_all_sexo' })
  async getAllSexo() {
    const rows = await this.sexoService.getAll();
    return { data: rows };
  }

  @MessagePattern({ cmd: 'get_all_etnia' })
  async getAllEtnia() {
    const rows = await this.etniaService.getAll();
    return { data: rows };
  }
}
