import { Controller, Get, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from 'src/contexts/auth/guards/auth.guard';
import { User } from '../infra/persistence/entities/user-profile.entity';
import { PresentationUser } from './presentation-object/presentation-user';
import { DomainError } from 'src/core/errors/domain-error';
import { UserFromRequestUseCase } from '../app/usecases/user-from-request.usecase';

@Controller('user')
export class UserController {
    constructor(
        private userFromRequest: UserFromRequestUseCase,
    ) { }

    @UseGuards(AuthGuard)
    @Get('profile')
    async getProfile(@Request() request) {
        const user: User | null = await this.userFromRequest.execute(request)
        if (user === null) {
            throw new DomainError({ code: "NO_USER_PROFILE", message: "No user profile found", statusCode: 404 })
        }
        const presentationUser: PresentationUser = { username: user.username, email: user.email }
        return presentationUser;
    }
}
