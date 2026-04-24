
import {
    CanActivate,
    ExecutionContext,
    Injectable,
} from '@nestjs/common';
import { AuthService } from '../app/services/auth.services';

@Injectable()
export class AuthGuard implements CanActivate {
    constructor(private authService: AuthService) { }

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const request = context.switchToHttp().getRequest();
        const token = this.authService.extractTokenFromHeader(request);
        if (!token) {
            return false;
        }
        const payload = await this.authService.verifyToken(token, "access");
        // request['user'] = payload;
        return true;
    }
}
