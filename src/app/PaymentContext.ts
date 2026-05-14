import { PaymentProviderFactory } from "../core/PaymentProviderFactory";
import { PaymentProvider } from "../core/PaymentProvider";

export class PaymentContext {
  private provider: PaymentProvider;

  constructor(factory: PaymentProviderFactory) {
    // Використання фабричного методу замість прямого виклику new
    this.provider = factory.createPaymentProvider();
  }

  public processPayment(amount: number, transactionId: string): void {
    console.log("--- Starting Payment Process ---");
    this.provider.authorize(amount);
    this.provider.capture(transactionId);
    console.log("--- Payment Completed Successfully ---");
  }

  public processRefund(transactionId: string): void {
    console.log("--- Starting Refund Process ---");
    this.provider.refund(transactionId);
    console.log("--- Refund Completed Successfully ---");
  }
}