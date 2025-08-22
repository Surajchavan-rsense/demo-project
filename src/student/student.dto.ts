import { IsEmail, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateStudentDto {
  @IsNotEmpty()
  program: string;

  @IsNotEmpty()
  firstName: string;

  @IsNotEmpty()
  middleName: string;

  @IsNotEmpty()
  lastName: string;

  @IsOptional()
  gender: string;

  @IsOptional()
  mobileNumber?: string;

  @IsOptional()
  registrationYear: string;

  @IsOptional()
  admitTo: string;

  @IsOptional()
  admissionDate?: string;

  @IsOptional()
  admissionType: string;

  @IsOptional()
  @IsEmail()
  email: string;
}
