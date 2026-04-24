import { Inject, Injectable } from "@nestjs/common";
import { User } from "../../infra/persistence/entities/user-profile.entity";
import type { UserRepositoryPort } from "../ports/user-repository.ports";
import { Payload } from "src/contexts/auth/type/auth.types";
import base64url from "base64url";
import { AuthService } from "src/contexts/auth/app/services/auth.services";
import { Request } from "express";

@Injectable()
export class UserFromRequestUseCase {
    constructor(
        @Inject("UserRepositoryPort")
        private readonly userRepository: UserRepositoryPort,
        private authService: AuthService,
    ) { }
    async execute(request: Request): Promise<User | null> {
        const token: string = this.authService.extractTokenFromHeader(request)!
        const payload: Payload = JSON.parse(base64url.decode(token.split('.')[1]))
        return this.userRepository.findOne(payload.username)
    }
}