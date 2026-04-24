import { Injectable } from "@nestjs/common";
import { AuthService } from "../services/auth.services";
import { DomainError } from "src/core/errors/domain-error";

@Injectable()
export class RefreshUsecase {
    constructor(private authService: AuthService) { }
    async execute(token: string) {
        return this.authService.refreshToken(token)
    }
}