import { IsNumber, IsString, MinLength } from 'class-validator';

export class ComputationDto {
    @IsNumber()
    number1!: number;

    @IsNumber()
    number2!: number;

    @IsString()
    operator!: string;
}