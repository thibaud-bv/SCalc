import { Inject, Injectable } from "@nestjs/common";
import { User } from "../../infra/persistence/entities/user-profile.entity";
import type { UserRepositoryPort } from "../ports/user-repository.ports";

@Injectable()
export class FindUserUsecase {
    constructor(
        @Inject("UserRepositoryPort")
        private readonly userRepository: UserRepositoryPort,) { }
    async execute(username: string): Promise<User | null> {
        return this.userRepository.findOne(username);
    }
}