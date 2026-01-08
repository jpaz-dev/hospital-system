import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMedicalRecordDto } from './dto/create-medical-record.dto';
import { Inject } from '@nestjs/common';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class MedicalRecordsService {
  constructor(
    private readonly prisma: PrismaService,

    @Inject('PATIENTS_SERVICE')
    private readonly patientsClient: ClientProxy,
  ) {}

  // RF-M1 + RF-M2
  async create(dto: CreateMedicalRecordDto) {
    // Validar paciente
    const patient = await firstValueFrom(
      this.patientsClient.send('patients.findById', {
        id: dto.patientId,
      }),
    );

    if (!patient) {
      throw new RpcException('Paciente no existe');
    }

    return this.prisma.medicalRecord.create({
      data: {
        doctorId: dto.doctorId,
        patientId: dto.patientId,
        date: new Date(dto.date),
        diagnosis: dto.diagnosis,
        treatment: dto.treatment,
      },
    });
  }

  // RF-M3
  findByPatient(patientId: string) {
    return this.prisma.medicalRecord.findMany({
      where: { patientId },
      orderBy: { date: 'desc' },
    });
  }
}
