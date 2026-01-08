import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateDoctorDto } from './dto/create-doctor.dto';
import { UpdateDoctorDto } from './dto/update-doctor.dto';

@Injectable()
export class DoctorsService {
  constructor(private prisma: PrismaService) {}

async create(dto: CreateDoctorDto) {
  return this.prisma.doctor.create({ data: dto });
}

async findById(id: string) {
  return this.prisma.doctor.findUnique({ where: { id } });
}

async findBySpecialty(specialty: string) {
  return this.prisma.doctor.findMany({
    where: { specialty, active: true },
  });
}

async update(id: string, dto: UpdateDoctorDto) {
  return this.prisma.doctor.update({
    where: { id },
    data: dto,
  });
}

async desactivate(id: string) {
  return this.prisma.doctor.update({
    where: { id },
    data: { active: false },
  });
}

}
