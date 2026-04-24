
import { Injectable } from '@nestjs/common';

@Injectable()
export class ComputationService {
    constructor(
        // private jwtService: JwtService,
    ) { }

    async compute(
        number1: number,
        operator: string,
        number2: number
    ): Promise<{ result: number } | string> {
        
        return { result: 67 }
    }
}
