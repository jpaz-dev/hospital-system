import { Controller, Post, Body, Get, Param, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Controller('medical-records')
export class MedicalRecordsController {
  constructor(
    @Inject('MEDICAL_RECORDS_SERVICE')
    private readonly client: ClientProxy,
  ) {}

  @Post()
  create(@Body() dto: any) {
    return firstValueFrom(
      this.client.send('medical-records.create', dto),
    );
  }

  @Get('patient/:id')
  findByPatient(@Param('id') id: string) {
    return firstValueFrom(
      this.client.send('medical-records.findByPatient', {
        patientId: id,
      }),
    );
  }
}
