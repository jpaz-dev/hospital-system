import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { AppointmentsService } from './appointments.service';
import { AppointmentsController } from './appointments.controller';
import { PrismaModule } from '../prisma/prisma.module';
import { envVars } from '../config/envs.validator';

@Module({
  imports: [
    PrismaModule,
    ClientsModule.register([
      {
        name: 'PATIENTS_SERVICE',
        transport: Transport.NATS,
        options: {
          servers: [envVars.NATS_SERVER],
        },
      },
      {
        name: 'DOCTORS_SERVICE',
        transport: Transport.NATS,
        options: {
          servers: [envVars.NATS_SERVER],
        },
      },
    ]),
  ],
  controllers: [AppointmentsController],
  providers: [AppointmentsService],
})
export class AppointmentsModule {}
