import { IsEmail, Length, IsString, MinLength } from 'class-validator';

export class RegisterDto {
    @IsEmail()
    @Length(2, 999)
    email!: string;

    @IsString()
    username!: string;

    @IsString()
    @MinLength(8)
    password!: string;
}