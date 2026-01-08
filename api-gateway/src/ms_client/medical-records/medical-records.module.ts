import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { MedicalRecordsController } from './medical-records.controller';
import { envVars } from '../../config/envs.validator';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'MEDICAL_RECORDS_SERVICE',
        transport: Transport.NATS,
        options: {
          servers: [envVars.NATS_SERVER],
        },
      },
    ]),
  ],
  controllers: [MedicalRecordsController],
})
export class MedicalRecordsModule {}

