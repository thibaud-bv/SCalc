import { Inject, Injectable } from "@nestjs/common";
import { User } from "../../infra/persistence/entities/user-profile.entity";
import type { UserRepositoryPort } from "../ports/user-repository.ports";

@Injectable()
export class UpdateUserUseCase {
    constructor(
        @Inject("UserRepositoryPort")
        private readonly userRepository: UserRepositoryPort,) { }
    async execute(id: number, partialUser: Partial<User>) {
        return this.userRepository.update(id, partialUser);
    }
}