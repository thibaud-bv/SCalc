import { Inject, Injectable } from "@nestjs/common";
import { BloomService } from "src/contexts/redis/app/services/bloomfilter.service";
import type { UserRepositoryPort } from "src/contexts/users/app/ports/user-repository.ports";
import { User } from "src/contexts/users/infra/persistence/entities/user-profile.entity";
import { DomainError } from "src/core/errors/domain-error";
import { NUMBER_PERMISSIONS, OPERATOR_PERMISSIONS, type PermissionMask } from "src/core/security/app/permission-mask";
import { togglePermissions } from "src/core/security/app/permissions";

@Injectable()
export class RegisterUsecase {
    constructor(
        @Inject("UserRepositoryPort")
        private readonly userRepository: UserRepositoryPort,
        private readonly bloomService: BloomService,
    ) { }
    async execute(username: string, pass: string, email: string): Promise<User> {
        if (await this.bloomService.exists(email) || await this.bloomService.exists(username)) {
            if (await this.userRepository.findOne(username) !== null) {
                throw new DomainError({ code: "EMAIL_OR_USERNAME_ALREADY_IN_USE", message: "Email or username already in use", statusCode: 409 })
            }
        }
        this.bloomService.add(username)
        this.bloomService.add(email)
        const numberPermissions: PermissionMask = togglePermissions(0n, NUMBER_PERMISSIONS.USE_1)
        const operatorPermissions: PermissionMask = togglePermissions(0n, OPERATOR_PERMISSIONS.ADD)
        return this.userRepository.register(username, pass, email, numberPermissions, operatorPermissions);

    }
}