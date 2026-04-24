import { IsString } from 'class-validator';

export class TokenRefreshDto {
    @IsString()
    token!: string;
}