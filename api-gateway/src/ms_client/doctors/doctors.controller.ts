import { Controller, Post, Get, Body, Inject, Query, Patch, Param } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Controller('doctors')
export class DoctorsController {
  constructor(
    @Inject('DOCTORS_SERVICE') private readonly client: ClientProxy,
  ) {}

  @Post()
  create(@Body() dto: any) {
    return firstValueFrom(this.client.send('doctors.create', dto));
  }

  @Get()
  findBySpecialty(@Query('specialty') specialty: string) {
    return firstValueFrom(
      this.client.send('doctors.findBySpecialty', { specialty }),
    );
  }

  @Patch(':id/desactivate')
  deactivate(@Param('id') id: string) {
    return firstValueFrom(
      this.client.send('doctors.desactivate', { id }),
    );
  }
}

