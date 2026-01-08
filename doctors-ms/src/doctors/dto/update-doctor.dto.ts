import { IsEmail, IsOptional, IsString } from 'class-validator';

export class UpdateDoctorDto {
  @IsOptional()
  @IsString()
  full_name?: string;

  @IsOptional()
  @IsString()
  specialty?: string;

  @IsOptional()
  @IsEmail()
  email?: string;
}
