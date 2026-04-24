
import { Inject, Injectable } from '@nestjs/common';
import Stripe from 'stripe';

@Injectable()
export class StripeService {
    private stripe: Stripe;
    constructor(
        @Inject('STRIPE_API_KEY')
        private readonly apiKey: string,
    ) {
        this.stripe = new Stripe(this.apiKey)
    }

    async createProductWithPrice(name: string, desc: string, price: number): Promise<Stripe.Product> {
        try {
            const product = await this.stripe.products.create({
                name: name,
                description: desc
            })
            await this.stripe.prices.create({
                unit_amount: price,
                currency: 'eur',
                product: product.id
            })
            return product
        }
        catch (error) {
            throw error
        }
    }

    async createSubscriptionProduct(
        name: string,
        desc: string,
        subscriptionPrice: number,
        subscriptionInterval: "month" | "year"
    ): Promise<Stripe.Product> {
        try {
            const product = await this.stripe.products.create({
                name: name,
                description: desc,
            })
            await this.stripe.prices.create({
                unit_amount: subscriptionPrice,
                currency: 'eur',
                product: product.id,
                recurring: {
                    interval: subscriptionInterval,
                },
            })
            return product
        }
        catch (error) {
            throw error
        }
    }

    async createSubscriptionToProduct(
        customerId: string,
        priceId: string
    ): Promise<Stripe.Subscription> {
        try {
            const subscription = await this.stripe.subscriptions.create({
                customer: customerId,
                items: [{ price: priceId }],
            });
            return subscription
        }
        catch (error) {
            throw error;
        }
    }

    async attachPaymentMethod(
        customerId: string,
        paymentMethodId: string,
    ): Promise<void> {
        try {
            await this.stripe.paymentMethods.attach(paymentMethodId, {
                customer: customerId,
            });
        } catch (error) {
            throw error;
        }
    }

    async createCustomer(name: string, email: string): Promise<Stripe.Customer> {
        try {
            const customer = await this.stripe.customers.create({ name: name, email: email });
            return customer;
        } catch (error) {
            throw error;
        }
    }

    async createCardPaymentMethod(cardNumber: string = '4242424242424242', expMonth: number = 4, expYear: number = 2029): Promise<Stripe.PaymentMethod> {
        try {
            const paymentMethod = await this.stripe.paymentMethods.create(
                {
                    type: 'card',
                    card: {
                        number: cardNumber,
                        exp_month: expMonth,
                        exp_year: expYear
                    }
                });
            return paymentMethod;
        } catch (error) {
            throw error;
        }
    }

    async createCheckoutSubcriptionSession(
        amount: number,
        currency: string,
        productId: string,
    ) {
        return this.createCheckoutSession(
            amount,
            currency,
            productId,
            1,
            "subscription"
        )
    }

    async createCheckoutPaymentSession(
        amount: number,
        currency: string,
        productId: string,
        quantity: number
    ) {
        return this.createCheckoutSession(
            amount,
            currency,
            productId,
            quantity,
            "payment"
        )
    }

    private async createCheckoutSession(
        amount: number,
        currency: string,
        productId: string,
        quantity: number,
        type: "payment" | "subscription"
    ): Promise<Stripe.Checkout.Session> {
        try {
            const session: Stripe.Checkout.Session = await this.stripe.checkout.sessions.create({
                line_items: [
                    {
                        price_data: {
                            currency: currency,
                            product_data: {
                                name: "Ultra " + type

                            },
                            unit_amount: amount,
                            recurring: type === "subscription" ? {
                                interval: "day"
                            } : undefined
                        },
                        quantity: quantity,
                    }
                ],
                mode: type,
                success_url: 'https://en.wikipedia.org/wiki/Special:Random',
                cancel_url: 'https://en.wikipedia.org/wiki/Error',
                metadata: {
                    productId: productId
                }
            })
            return session
        } catch (error) {
            console.error('Error creating session:', error);
            throw error
        }
    }

    // async handleWebhook(event: Stripe.Event) {
    //     switch (event.type) {
    //         case 'checkout.session.completed':
    //             console.log('Checkout session completed:', event.data.object);
    //             // Implement your business logic for successful checkout here
    //             // For example:
    //             const session = event.data.object as Stripe.Checkout.Session;
    //             // You can retrieve relevant information from the session object
    //             const { payment_status, customer, metadata } = session;

    //             if (payment_status === 'paid') {
    //                 // Handle successful payment, e.g., update order status in the database
    //                 console.log(`Payment was successful for customer: ${customer}`);
    //                 // You might want to send an email or update your database here
    //             } else {
    //                 console.log('Payment status is not successful:', payment_status);
    //             }
    //             break;

    //         case 'checkout.session.expired':
    //             console.log('Checkout session expired:', event.data.object);
    //             // Handle session expiration (e.g., notify the user or update the database)
    //             break;

    //         default:
    //             console.log(`Unhandled event type ${event.type}`);
    //             break;
    //     }
    // }

    // async getHookStuff(req: Request, sig: string) {

    //     const endpointSecret = process.env.WEB_HOOK_SECRET;
    //     let event: Stripe.Event;

    //     try {
    //         event = this.stripe.webhooks.constructEvent(
    //             req.body,
    //             sig,
    //             endpointSecret,
    //         );
    //     } catch (err) {
    //         throw err;
    //     }
    //     return event
    // }

    async getCustomers() {
        try {
            const customers = await this.stripe.customers.list({});
            return customers.data;
        } catch (error) {
            throw error;
        }
    }

    async getProducts() {
        try {
            const products = await this.stripe.products.list({});
            return products.data;
        } catch (error) {
            throw error;
        }
    }
}
