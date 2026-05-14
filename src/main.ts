import { PaymentProviderFactory } from "./core/PaymentProviderFactory";
import { StripeFactory } from "./providers/stripe/StripeFactory";
import { PaypalFactory } from "./providers/paypal/PaypalFactory";
import { AppleFactory } from "./providers/apple/AppleFactory";
import { PaymentContext } from "./app/PaymentContext";

function run() {
  const providers = ["stripe", "paypal", "apple"];
  // Динамічно обираємо провайдера (імітація вибору користувача)
  const selectedProviderType = providers[Math.floor(Math.random() * providers.length)];
  
  let factory: PaymentProviderFactory;

  // Фабричний шар: вибір конкретної фабрики
  switch (selectedProviderType) {
    case "stripe":
      factory = new StripeFactory();
      break;
    case "paypal":
      factory = new PaypalFactory();
      break;
    case "apple":
      factory = new AppleFactory();
      break;
    default:
      throw new Error("Unknown provider type");
  }

  // Робота з контекстом через інтерфейс фабрики
  const paymentContext = new PaymentContext(factory);
  
  paymentContext.processPayment(150.75, "TXN-998877");
  console.log(""); 
  paymentContext.processRefund("TXN-998877");
}

run();