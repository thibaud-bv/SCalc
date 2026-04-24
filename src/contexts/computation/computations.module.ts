import { Module } from '@nestjs/common';
import { ComputationsController } from './api/computations.controller';
import { ComputationService } from './app/service/computation.service';
import { AuthService } from '../auth/app/services/auth.services';
import { UsersModule } from '../users/users.module';
import { ComputeUsecase } from './app/usecase/computation.usecase';
import { UserFromRequestUseCase } from '../users/app/usecases/user-from-request.usecase';
import { TypeOrmUserRepository } from '../users/infra/persistence/repository/typeormuser.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../users/infra/persistence/entities/user-profile.entity';
import { TogglePermissionsUsecase } from 'src/core/security/app/usecases/toggle-permission.usecase';
import { UpdateUserUseCase } from '../users/app/usecases/update-user.usecase';

@Module({
    controllers: [ComputationsController],
    imports: [
        UsersModule,
        TypeOrmModule.forFeature([User]),
    ],
    providers: [
        ComputationService,
        AuthService,
        ComputeUsecase,
        UserFromRequestUseCase,
        TogglePermissionsUsecase,
        UpdateUserUseCase,
        {
            provide: "UserRepositoryPort",
            useClass: TypeOrmUserRepository,
        },]
})
export class ComputationsModule { }
