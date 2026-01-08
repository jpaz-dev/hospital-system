import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { DoctorsController } from './doctors.controller';
import { envVars } from 'src/config/envs.validator';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'DOCTORS_SERVICE',
        transport: Transport.NATS,
        options: { servers: [envVars.NATS_SERVER] },
      },
    ]),
  ],
  controllers: [DoctorsController],
})
export class DoctorsModule {}
