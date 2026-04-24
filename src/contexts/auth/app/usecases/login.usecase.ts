import { Injectable } from "@nestjs/common";
import { TypeOrmUserRepository } from "src/contexts/users/infra/persistence/repository/typeormuser.repository";
import { AuthService } from "../services/auth.services";

@Injectable()
export class LoginUsecase {
    constructor(private userRepository: TypeOrmUserRepository, private authService: AuthService) { }
    async execute(
        username: string,
        pass: string
    ): Promise<{ access_token: string, refresh_token: string } | string> {
        const user = await this.userRepository.findOne(username);
        if (user?.password !== this.authService.hash(pass)) {
            return 'user: ' + user?.username + ' username or password incorrect!';
        }
        return {
            access_token: this.authService.createToken(user, true, "access"),
            refresh_token: this.authService.createToken(user, true, "refresh"),
        };
    }
}