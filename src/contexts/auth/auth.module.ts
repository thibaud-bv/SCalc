
import { Module } from '@nestjs/common';
import { UsersModule } from '../users/users.module';
import { AuthService } from './app/services/auth.services';
import { AuthController } from './api/auth.controller';
import { JwtModule } from '@nestjs/jwt';
import { jwtConstants } from './constants/auth.constants';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../users/infra/persistence/entities/user-profile.entity';
import { RegisterUsecase } from './app/usecases/register.usecase';
import { LoginUsecase } from './app/usecases/login.usecase';
import { RefreshUsecase } from './app/usecases/refresh.usecase';
import { TypeOrmUserRepository } from '../users/infra/persistence/repository/typeormuser.repository';
import { BloomService } from '../redis/app/services/bloomfilter.service';

@Module({
    imports: [
        UsersModule,
        TypeOrmModule.forFeature([User]),
        JwtModule.register({
            global: true,
            secret: jwtConstants.supersecretconstant,
            signOptions: { expiresIn: '600s' }
        }),

    ],
    providers: [
        AuthService,
        RegisterUsecase,
        LoginUsecase,
        RefreshUsecase,
        {
            provide: "UserRepositoryPort",
            useClass: TypeOrmUserRepository,
        },
        BloomService
    ],
    controllers: [AuthController],
})
export class AuthModule { }
