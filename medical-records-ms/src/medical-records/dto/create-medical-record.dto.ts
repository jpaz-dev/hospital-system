import { IsUUID, IsString, IsDateString } from 'class-validator';

export class CreateMedicalRecordDto {
  @IsUUID()
  doctorId: string;

  @IsUUID()
  patientId: string;

  @IsDateString()
  date: string;

  @IsString()
  diagnosis: string;

  @IsString()
  treatment: string;
}
