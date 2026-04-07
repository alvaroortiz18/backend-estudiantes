import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EstudiantesController } from './controllers/estudiantes.controller';
import { Etnia } from './entities/etnia.entity';
import { Estudiante } from './entities/estudiante.entity';
import { Sexo } from './entities/sexo.entity';
import { EstudiantesService } from './services/ estudiantes.service';

@Module({
  imports: [TypeOrmModule.forFeature([Estudiante, Sexo, Etnia])],
  controllers: [EstudiantesController],
  providers: [EstudiantesService],
  exports: [EstudiantesModule, TypeOrmModule],
})
export class EstudiantesModule { }
