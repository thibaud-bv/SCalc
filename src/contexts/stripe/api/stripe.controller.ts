import { Body, Controller, Post, Get, Header, Headers, Req } from '@nestjs/common';
import { StripeService } from '../app/services/stripe.service';
import Stripe from 'stripe';
import { Request } from 'express';

@Controller('stripe')
export class StripeController {
    constructor(private stripeService: StripeService) { }

    @Post('create-product')
    createProduct(@Body() productDto: Record<string, any>) {
        return this.stripeService.createProductWithPrice(productDto.name, productDto.desc, productDto.price);
    }

    @Post('create-subscription-product')
    createSubscriptionProduct(@Body() subscriptionDto: { name: string, desc: string, subscriptionPrice: number, subscriptionInterval: "month" | "year" }) {
        return this.stripeService.createSubscriptionProduct(subscriptionDto.name, subscriptionDto.desc, subscriptionDto.subscriptionPrice, subscriptionDto.subscriptionInterval);
    }

    /**
     * Idempotence ?
     */
    @Post('create-subscription-to-product')
    createSubscription(@Body() subscriptionDto: { customerId: string, priceId: string }) {
        return this.stripeService.createSubscriptionToProduct(subscriptionDto.customerId, subscriptionDto.priceId)
    }


    @Post('create-customer')
    async createCustomer(@Body() customerDto: { name: string, email: string }) {
        const customer: Stripe.Customer = await this.stripeService.createCustomer(customerDto.name, customerDto.email)
        const paymentMethod: Stripe.PaymentMethod = await this.stripeService.createCardPaymentMethod()
        this.stripeService.attachPaymentMethod(customer.id, paymentMethod.id)
        return customer
    }

    @Post('create-checkout-payment-session')
    async createCheckoutPaymentSession(
        @Body() body: { foo: string }
    ): Promise<Stripe.Checkout.Session> {
        return this.stripeService.createCheckoutPaymentSession(10000, "eur", "prod_1234", 1)
    }

    @Post('create-checkout-subscription-session')
    async createCheckoutSubscriptionSession(
        @Body() body: { foo: string }
    ): Promise<Stripe.Checkout.Session> {
        return this.stripeService.createCheckoutSubcriptionSession(100, "eur", "prod_5678")
    }

    // @Post('webhook')
    // async handleStripeWebhook(
    //     @Req() req: Request,
    //     @Headers('stripe-signature') sig: string,
    // ) {
    //     const event: Stripe.Event = await this.stripeService.getHookStuff(req, sig)

    //     await this.stripeService.handleWebhook(event);
    // }

    @Get('customers')
    getCustomers() {
        return this.stripeService.getCustomers()
    }

    @Get('products')
    getProducts() {
        return this.stripeService.getProducts()
    }
}
