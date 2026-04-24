// bloom.service.ts
import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
import Redis from 'ioredis';

@Injectable()
export class BloomService implements OnModuleInit {
    private readonly filterKey = 'my_bloom_filter';

    constructor(
        @Inject('REDIS_CLIENT') private readonly redis: Redis,
    ) { }

    async onModuleInit() {
        // Create filter if not exists
        const exists = await this.redis.exists(this.filterKey);

        if (!exists) {
            // error_rate = 0.01 (1%)
            // capacity = 100000
            await this.redis.call(
                'BF.RESERVE',
                this.filterKey,
                0.01,
                100000,
            );
        }
    }

    async add(value: string): Promise<boolean> {
        const result = await this.redis.call(
            'BF.ADD',
            this.filterKey,
            value,
        );
        return result === 1;
    }

    async exists(value: string): Promise<boolean> {
        const result = await this.redis.call(
            'BF.EXISTS',
            this.filterKey,
            value,
        );
        console.log(value, result)
        return result === 1;
    }
}