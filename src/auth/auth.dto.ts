import {
  IsEmail,
  IsString,
  MinLength,
  MaxLength
} from 'class-validator';

export class RegisterDto {

  @IsString()
  @MaxLength(100)
  FullName: string;

  @IsEmail()
  @MaxLength(150)
  Email: string;

  @IsString()
  @MinLength(8)
  @MaxLength(72)
  Password: string;
}

export class LoginDto {

  @IsEmail()
  Email: string;

  @IsString()
  Password: string;
}