import { Module } from '@nestjs/common';
import { MedicalRecordsService } from './medical-records.service';
import { MedicalRecordsController } from './medical-records.controller';
import { PrismaModule } from '../prisma/prisma.module';
import { ClientsModule, Transport } from '@nestjs/microservices';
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
    ]),
  ],
  controllers: [MedicalRecordsController],
  providers: [MedicalRecordsService],
})
export class MedicalRecordsModule {}
