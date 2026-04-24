import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './infra/persistence/entities/user-profile.entity';
import { TypeOrmUserRepository } from './infra/persistence/repository/typeormuser.repository';
import { UserController } from './api/user.controller';
import { AuthService } from '../auth/app/services/auth.services';
import { FindUserUsecase } from './app/usecases/find-user.usecase';
import { UserFromRequestUseCase } from './app/usecases/user-from-request.usecase';

@Module({
    imports: [TypeOrmModule.forFeature([User])],
    providers: [
        TypeOrmUserRepository,
        AuthService,
        FindUserUsecase,
        UserFromRequestUseCase,
        {
            provide: "UserRepositoryPort",
            useClass: TypeOrmUserRepository,
        }],
    exports: [TypeOrmUserRepository],
    controllers: [UserController]
})
export class UsersModule { }
