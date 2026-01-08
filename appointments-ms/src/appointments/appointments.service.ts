import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { RescheduleAppointmentDto } from './dto/reschedule-appointment.dto';
import { Inject } from '@nestjs/common';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class AppointmentsService {
  constructor(
    private readonly prisma: PrismaService,

    @Inject('PATIENTS_SERVICE')
    private readonly patientsClient: ClientProxy,

    @Inject('DOCTORS_SERVICE')
    private readonly doctorsClient: ClientProxy,
  ) {}

  async create(dto: CreateAppointmentDto) {
    try {
      console.log('DTO recibido:', dto);

      const date = new Date(dto.date);

      if (date < new Date()) {
        throw new RpcException('Fecha inválida');
      }

      const patient = await firstValueFrom(
        this.patientsClient.send('patients.findById', {
          id: dto.patientId,
        }),
      );

      if (!patient) {
        throw new RpcException('Paciente no existe');
      }

      const doctor = await firstValueFrom(
        this.doctorsClient.send('doctors.findById', {
          id: dto.doctorId,
        }),
      );

      console.log('Doctor:', doctor);

      //if (!doctor || doctor.status !== 'True') {
      //  throw new RpcException('Doctor no disponible');
      //}

      const exists = await this.prisma.appointment.findFirst({
        where: {
          doctorId: dto.doctorId,
          date,
        },
      });

      if (exists) {
        throw new RpcException('Cita duplicada');
      }

      return this.prisma.appointment.create({
        data: {
          patientId: dto.patientId,
          doctorId: dto.doctorId,
          specialty: dto.specialty,
          date,
          status: 'agendada',
        },
      });
    } catch (error) {
      console.error('ERROR REAL EN APPOINTMENTS-MS:', error);
      throw new RpcException(
        error.message || 'Error interno en appointments',
      );
    }
  }

  findByPatient(patientId: string) {
    return this.prisma.appointment.findMany({
      where: { patientId },
    });
  }

  findByDate(date: string) {
    return this.prisma.appointment.findMany({
      where: { date: new Date(date) },
    });
  }

  cancel(id: string) {
    return this.prisma.appointment.update({
      where: { id },
      data: { status: 'cancelada' },
    });
  }

  reschedule(id: string, dto: RescheduleAppointmentDto) {
    const date = new Date(dto.date);

    if (date < new Date()) {
      throw new RpcException('Fecha inválida');
    }

    return this.prisma.appointment.update({
      where: { id },
      data: {
        date,
        status: 'reprogramada',
      },
    });
  }
}
