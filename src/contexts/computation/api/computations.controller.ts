import { Body, Controller, UseGuards, Get, Request, Inject } from '@nestjs/common';
import { AuthGuard } from 'src/contexts/auth/guards/auth.guard';
import { ComputeUsecase } from '../app/usecase/computation.usecase';
import { ComputationDto } from './dtos/computation-dto';
import { DomainError } from 'src/core/errors/domain-error';
import { UserFromRequestUseCase } from 'src/contexts/users/app/usecases/user-from-request.usecase';
import { User } from 'src/contexts/users/infra/persistence/entities/user-profile.entity';
import { TogglePermissionsUsecase } from 'src/core/security/app/usecases/toggle-permission.usecase';
import { PermissionMask } from 'src/core/security/app/permission-mask';
import { UpdateUserUseCase } from 'src/contexts/users/app/usecases/update-user.usecase';

@Controller('compute')
export class ComputationsController {
    constructor(
        private computeUsecase: ComputeUsecase,
        private userFromRequest: UserFromRequestUseCase,
        private togglePermissionsUsecase: TogglePermissionsUsecase,
        private updateUser: UpdateUserUseCase
    ) { }

    @UseGuards(AuthGuard)
    @Get('compute')
    async compute(@Body() computationDto: ComputationDto, @Request() req) {
        const operators = ['+', '-', '*', '/']
        const { number1, number2, operator } = computationDto
        if (operators.includes(operator)) {
            console.log(computationDto)
            const result: number = this.computeUsecase.execute(computationDto)
            const user: User | null = await this.userFromRequest.execute(req)
            if (user === null) {
                throw new DomainError({
                    code: "INVALID_USER",
                    message: "Invalid user",
                    statusCode: 400
                })
            }
            const newPermissions: PermissionMask = await this.togglePermissionsUsecase.execute(result.toString(), BigInt(user?.numberPermissions))
            this.updateUser.execute(user.id, { numberPermissions: newPermissions.toString() })
            return result
        }
        throw new DomainError({ code: "UNKNOWN_OPERATOR", message: "Unknown operator", statusCode: 400 })
    }
}
