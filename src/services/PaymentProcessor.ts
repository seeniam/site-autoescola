import {
  CreateFiservPayment,
  IPaymentEntry,
} from "./payments/CreateFiservPayment";
import { ICreateTransactionResponse } from "./payments/CreateTransaction";

// Interfaces para os métodos de pagamento
interface PaymentMethod {
  payWithCard(payload: IPaymentEntry): Promise<
    | ICreateTransactionResponse
    | {
        error: string;
      }
  >;
  payWithPix(payload: IPaymentEntry): Promise<
    | ICreateTransactionResponse
    | {
        error: string;
      }
  >;
}

interface IErroMessage {
  message: string;
}

// Implementação para Fiserv
export class FiservPayment implements PaymentMethod {
  async payWithCard(
    payload: IPaymentEntry
  ): Promise<ICreateTransactionResponse | { error: string }> {
    try {
      const response = await CreateFiservPayment(payload);

      if (!response) {
        return { error: "Erro ao processar o pagamento" };
      }

      return response;
    } catch (err: any) {
      return err.response.data;
    }
  }

  async payWithPix(
    payload: IPaymentEntry
  ): Promise<ICreateTransactionResponse | { error: any }> {
    payload.authorizer_id = "440";
    try {
      const response = await CreateFiservPayment(payload);

      if (!response) {
        return { error: "Erro ao processar o pagamento" };
      }

      return response;
    } catch (err) {
      console.error("Erro no pagamento com cartão pela Fiserv:", err);
      throw err;
    }
  }
}

export class PaymentProcessor {
  private paymentMethod: PaymentMethod;

  constructor(method: "fiserv" | "pagarme") {
    if (method === "fiserv") {
      this.paymentMethod = new FiservPayment();
    } else {
      throw new Error("Método de pagamento inválido.");
    }
  }

  async payWithCard(payload: IPaymentEntry): Promise<any> {
    return this.paymentMethod.payWithCard(payload);
  }

  async payWithPix(payload: IPaymentEntry): Promise<any> {
    return this.paymentMethod.payWithPix(payload);
  }
}
