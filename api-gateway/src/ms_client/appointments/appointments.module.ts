import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { AppointmentsController } from './appointments.controller';
import { envVars } from '../../config/envs.validator';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'APPOINTMENTS_SERVICE',
        transport: Transport.NATS,
        options: {
          servers: [envVars.NATS_SERVER],
        },
      },
    ]),
  ],
  controllers: [AppointmentsController],
})
export class AppointmentsModule {}
