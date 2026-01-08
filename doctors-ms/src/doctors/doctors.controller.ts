import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { DoctorsService } from './doctors.service';
import { CreateDoctorDto } from './dto/create-doctor.dto';
import { UpdateDoctorDto } from './dto/update-doctor.dto';

@Controller()
export class DoctorsController {
  constructor(private readonly service: DoctorsService) {}

  @MessagePattern('doctors.create')
  create(@Payload() dto: CreateDoctorDto) {
    return this.service.create(dto);
  }

  @MessagePattern('doctors.findById')
  findById(@Payload('id') id: string) {
    return this.service.findById(id);
  }

  @MessagePattern('doctors.findBySpecialty')
  findBySpecialty(@Payload('specialty') specialty: string) {
    return this.service.findBySpecialty(specialty);
  }

  @MessagePattern('doctors.update')
  update(@Payload() data: { id: string; dto: UpdateDoctorDto }) {
    return this.service.update(data.id, data.dto);
  }

  @MessagePattern('doctors.desactivate')
  deactivate(@Payload('id') id: string) {
    return this.service.desactivate(id);
  }
}

