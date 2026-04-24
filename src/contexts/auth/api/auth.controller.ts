import { Body, Controller, Post } from '@nestjs/common';
import { LoginUsecase } from '../app/usecases/login.usecase';
import { RegisterUsecase } from '../app/usecases/register.usecase';
import { User } from 'src/contexts/users/infra/persistence/entities/user-profile.entity';
import { RefreshUsecase } from '../app/usecases/refresh.usecase';
import { LoginDto } from './dtos/login.dto';
import { RegisterDto } from './dtos/register.dto';
import { TokenRefreshDto } from './dtos/token-refresh.dto';
import { AuthService } from '../app/services/auth.services';

@Controller('auth')
export class AuthController {
    constructor(
        private login: LoginUsecase,
        private register: RegisterUsecase,
        private refresh: RefreshUsecase,
        private authService: AuthService,
    ) { }

    @Post('login')
    signIn(@Body() signInDto: LoginDto) {
        return this.login.execute(signInDto.username, signInDto.password);
    }


    @Post('register')
    createAccount(@Body() accountCreationDto: RegisterDto): Promise<User> {
        return this.register.execute(
            accountCreationDto.username,
            this.authService.hash(accountCreationDto.password),
            accountCreationDto.email,
        );
    }

    @Post('refresh')
    refreshToken(@Body() refreshDto: TokenRefreshDto): Promise<string> {
        return this.refresh.execute(refreshDto.token)
    }
}
