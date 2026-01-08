import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { MedicalRecordsService } from './medical-records.service';
import { CreateMedicalRecordDto } from './dto/create-medical-record.dto';

@Controller()
export class MedicalRecordsController {
  constructor(private readonly service: MedicalRecordsService) {}

  // RF-M1
  @MessagePattern('medical-records.create')
  create(@Payload() dto: CreateMedicalRecordDto) {
    return this.service.create(dto);
  }

  // RF-M3
  @MessagePattern('medical-records.findByPatient')
  findByPatient(@Payload('patientId') patientId: string) {
    return this.service.findByPatient(patientId);
  }
}
