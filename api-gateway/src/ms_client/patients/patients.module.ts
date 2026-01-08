import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { PatientsController } from './patients.controller';
import { envVars } from '../../config/envs.validator';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'PATIENTS_SERVICE',
        transport: Transport.NATS,
        options: {
          servers: [envVars.NATS_SERVER],
        },
      },
    ]),
  ],
  controllers: [PatientsController],
})
export class PatientsModule {}


