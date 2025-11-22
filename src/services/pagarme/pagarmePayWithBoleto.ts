import { IPagarmeResponse } from "@/@types/IPagarmeResponse";
import { api } from "../api";
import { IPagarmeError } from "@/@types/IPagarmeError";

export interface IEntryPayWithBoleto {
  courses: any;
  customer: ICustomer;
}

interface ICustomer {
  name: string;
  email: string;
  document: string;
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

export interface IPayWithBoletoError {
  status: string;
  message: string;
}

export async function pagarmePayWithBoleto({
  courses,
  customer,
}: IEntryPayWithBoleto): Promise<IPagarmeResponse | IPagarmeError> {
  try {
    const pagarmePayload = {
      courses,
      customer,
    };

    const { data: pagarmeResponse } = await api.post(
      "/api/payment-billet",
      pagarmePayload
    );

    return pagarmeResponse.data;
  } catch (err: any) {
    console.error(err);
    return err.response;
  }
}
