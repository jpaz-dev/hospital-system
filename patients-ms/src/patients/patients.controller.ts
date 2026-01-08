import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { PatientsService } from './patients.service';
import { CreatePatientDto } from './dto/create-patient.dto';
import { UpdatePatientDto } from './dto/update-patient.dto';

@Controller()
export class PatientsController {
  constructor(private readonly service: PatientsService) {}

  @MessagePattern('patients.create')
  create(@Payload() dto: CreatePatientDto) {
    return this.service.create(dto);
  }

  @MessagePattern('patients.findById')
  findById(@Payload('id') id: string) {
    return this.service.findById(id);
  }

  @MessagePattern('patients.findAll')
  findAll() {
    return this.service.findAll();
  }

  @MessagePattern('patients.update')
  update(@Payload() data: { id: string; dto: UpdatePatientDto }) {
    return this.service.update(data.id, data.dto);
  }

  @MessagePattern('patients.desactivate')
  deactivate(@Payload('id') id: string) {
    return this.service.desactivate(id);
  }
}
