import { Module, Global } from '@nestjs/common';
import Redis from 'ioredis';
import { BloomController } from '../api/bloomfilter.controller';
import { BloomService } from './services/bloomfilter.service';

@Global()
@Module({
    controllers: [BloomController],
    providers: [
        {
            provide: 'REDIS_CLIENT',
            useFactory: () => {
                return new Redis({
                    host: 'localhost',
                    port: 6379,
                });
            },
        },
        BloomService
    ],
    exports: ['REDIS_CLIENT'],
})
export class RedisModule { }