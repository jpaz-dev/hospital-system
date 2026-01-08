import { Controller, Post, Get, Body, Param, Patch, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Controller('patients')
export class PatientsController {
  constructor(
    @Inject('PATIENTS_SERVICE') private readonly client: ClientProxy,
  ) {}

  @Post()
  create(@Body() dto: any) {
    return firstValueFrom(
      this.client.send('patients.create', dto),
    );
  }

  @Get()
  findAll() {
    return firstValueFrom(
      this.client.send('patients.findAll', {}),
    );
  }

  @Get(':id')
  findById(@Param('id') id: string) {
    return firstValueFrom(
      this.client.send('patients.findById', { id }),
    );
  }

  // ✅ ESTE ES EL QUE TE FALTABA
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() dto: any,
  ) {
    return firstValueFrom(
      this.client.send('patients.update', {
        id,
        dto,
      }),
    );
  }

  @Patch(':id/desactivate')
  deactivate(@Param('id') id: string) {
    return firstValueFrom(
      this.client.send('patients.desactivate', { id }),
    );
  }
}
