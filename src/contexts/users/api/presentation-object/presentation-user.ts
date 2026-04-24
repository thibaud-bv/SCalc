import { IsEmail, IsString } from 'class-validator';

export class PresentationUser {
    @IsString()
    username!: string;

    @IsEmail()
    email!: string;
}