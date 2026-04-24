import { Injectable } from "@nestjs/common";
import { ComputationDto } from "../../api/dtos/computation-dto";
import { DomainError } from "src/core/errors/domain-error";

@Injectable()
export class ComputeUsecase {
    constructor() { }
    execute(computation: ComputationDto): number {
        switch (computation.operator) {
            case '+':
                return computation.number1 + computation.number2
            case '-':
                return computation.number1 - computation.number2
            case '*':
                return computation.number1 * computation.number2
            case '/':
                if (computation.number2 === 0) {
                    throw new DomainError({ code: "DIVISION_BY_ZERO", message: "Division by zero", statusCode: 400 })
                }
                return computation.number1 / computation.number2
            default:
                throw new DomainError({ code: "UNKNOWN_OPERATOR", message: "Unknown operator", statusCode: 400 })
        }
    }
}