import { Module } from '@nestjs/common';
import { DoctorsModule } from './ms_client/doctors/doctors.module';
import { AppointmentsModule } from './ms_client/appointments/appointments.module';
import { MedicalRecordsModule } from './ms_client/medical-records/medical-records.module';
import { PatientsModule } from './ms_client/patients/patients.module';

@Module({
  imports: [
    PatientsModule,
    DoctorsModule,
    AppointmentsModule,
    MedicalRecordsModule,
  ],
})
export class AppModule {}