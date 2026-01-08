import { Controller,Post,Body,Inject,Get,Param,Patch, } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Controller('appointments')
export class AppointmentsController {
  constructor(
    @Inject('APPOINTMENTS_SERVICE')
    private readonly client: ClientProxy,
  ) {}

  @Post()
  create(@Body() dto: any) {
    return firstValueFrom(
      this.client.send('appointments.create', dto),
    );
  }

  @Get('patient/:id')
  findByPatient(@Param('id') id: string) {
    return firstValueFrom(
      this.client.send('appointments.findByPatient', { id }),
    );
  }

  @Get('date/:date')
  findByDate(@Param('date') date: string) {
    return firstValueFrom(
      this.client.send('appointments.findByDate', { date }),
    );
  }

  @Patch(':id/cancel')
  cancel(@Param('id') id: string) {
    return firstValueFrom(
      this.client.send('appointments.cancel', { id }),
    );
  }

  @Patch(':id/reschedule')
  reschedule(@Param('id') id: string, @Body() dto: any) {
    return firstValueFrom(
      this.client.send('appointments.reschedule', {
        id,
        ...dto,
      }),
    );
  }
}
