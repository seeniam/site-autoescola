import { IPagarmeResponse } from "@/@types/IPagarmeResponse";
import { api } from "../api";
import { IPagarmeError } from "@/@types/IPagarmeError";

export interface IEntryPayWithCreditCard {
  courses: any;
  customer: ICustomer;
  payments: IPayment[];
}

interface ICustomer {
  name: string;
  email: string;
  document: string;
  document_type: string;
  type: string;
  phones: {
    mobile_phone: {
      country_code: string;
      area_code: string;
      number: string;
    };
  };
  birthday: string;
  metadata: any;
}

interface IPayment {
  payment_method: string;
  credit_card: {
    card_data?: {
      number: string;
      holder_name: string;
      exp_month: string;
      exp_year: string;
      cvv: string;
      label: string;
    };
    operation_type: string;
    card_token?: string;
    installments: number;
    statement_descriptor: string;
    card: {
      billing_address: {
        line_1: string;
        line_2: string;
        zip_code: string;
        city: string;
        country: string;
        state: string;
      };
    };
  };
}

export async function payWithCreditCard({
  courses,
  customer,
  payments,
}: IEntryPayWithCreditCard): Promise<IPagarmeResponse | IPagarmeError> {
  try {
    delete payments[0].credit_card.card_data;

    const pagarmePayload = {
      items: courses,
      customer,
      payments,
    };

    const { data: pagarmeResponse } = await api.post(
      "/api/payment-card",
      pagarmePayload
    );

    return pagarmeResponse.data;
  } catch (err: any) {
    console.error(err);
    return err.response.data;
  }
}
