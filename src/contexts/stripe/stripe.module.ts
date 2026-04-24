import { DynamicModule, Module } from "@nestjs/common";
import { StripeService } from "./app/services/stripe.service";
import { StripeController } from "./api/stripe.controller";
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({})
export class StripeModule {
    static fortRootAsync(): DynamicModule {
        return {
            module: StripeModule,
            controllers: [StripeController],
            imports: [ConfigModule.forRoot()],
            providers: [StripeService,
                {
                    provide: 'STRIPE_API_KEY',
                    useFactory: async (configService: ConfigService) =>
                        configService.get('STRIPE_API_KEY'),
                    inject: [ConfigService],
                },],
        }
    }
}
