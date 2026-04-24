import { Module } from '@nestjs/common';
import { ChatGateway } from './api/gateway/chat-gateway';
import { UsersModule } from '../users/users.module';
import { AuthService } from '../auth/app/services/auth.services';

@Module({
    imports: [UsersModule],
    providers: [ChatGateway, AuthService],
})
export class ChatModule { }
