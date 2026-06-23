import { Module } from '@nestjs/common';
import { EstudiantesController } from './controllers/estudiantes.controller';
import { EstudiantesService } from './services/ estudiantes.service';
import { SexoService } from './services/sexo.service';
import { EtniaService } from './services/etnia.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Estudiante } from './entities/estudiante.entity';
import { Sexo } from './entities/sexo.entity';
import { Etnia } from './entities/etnia.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Estudiante, Sexo, Etnia])],
  controllers: [EstudiantesController],
  providers: [EstudiantesService, SexoService, EtniaService],
  exports: [EstudiantesModule, TypeOrmModule],
})
export class EstudiantesModule {}
