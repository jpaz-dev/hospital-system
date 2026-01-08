import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePatientDto } from './dto/create-patient.dto';
import { UpdatePatientDto } from './dto/update-patient.dto';

@Injectable()
export class PatientsService {

  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreatePatientDto) {
    return this.prisma.patient.create({
      data: dto,
    });
  }

  async findById(id: string) {
    return this.prisma.patient.findUnique({ where: { id } });
  }

  async findAll() {
    return this.prisma.patient.findMany({ where: { active: true } });
  }

  async update(id: string, dto: UpdatePatientDto) {
    return this.prisma.patient.update({
      where: { id },
      data: dto,
    });
  }

  async desactivate(id: string) {
    return this.prisma.patient.update({
      where: { id },
      data: { active: false },
    });
  }

}
