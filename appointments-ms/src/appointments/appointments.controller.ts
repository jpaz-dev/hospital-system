import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { AppointmentsService } from './appointments.service';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { RescheduleAppointmentDto } from './dto/reschedule-appointment.dto';

@Controller()
export class AppointmentsController {
  constructor(private readonly service: AppointmentsService) {}

  @MessagePattern('appointments.create')
  create(@Payload() dto: CreateAppointmentDto) {
    return this.service.create(dto);
  }

  @MessagePattern('appointments.findByPatient')
  findByPatient(@Payload('id') id: string) {
    return this.service.findByPatient(id);
  }

  @MessagePattern('appointments.findByDate')
  findByDate(@Payload('date') date: string) {
    return this.service.findByDate(date);
  }

  @MessagePattern('appointments.cancel')
  cancel(@Payload('id') id: string) {
    return this.service.cancel(id);
  }

  @MessagePattern('appointments.reschedule')
  reschedule(@Payload() data: { id: string; date: string }) {
    return this.service.reschedule(data.id, { date: data.date });
  }
}
