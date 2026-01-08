import { IsBoolean, IsEmail, IsOptional, IsString } from 'class-validator';

export class CreatePatientDto {
  @IsString()
  dni: string;

  @IsString()
  full_name: string;

  @IsString()
  sex: string;

  @IsEmail()
  email: string;

  @IsOptional()
  @IsBoolean()
  active?: boolean;
}
