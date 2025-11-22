import { IPagarmeResponse } from "@/@types/IPagarmeResponse";
import { api } from "../api";
import { IPagarmeError } from "@/@types/IPagarmeError";

export interface IEntryPayWithPix {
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

export interface IPayWithPixError {
  status: string;
  message: string;
}

export async function pagarmePayWithPix({
  courses,
  customer,
}: IEntryPayWithPix): Promise<IPagarmeResponse | IPagarmeError> {
  try {
    const pagarmePayload = {
      courses,
      customer,
    };

    const { data: pagarmeResponse } = await api.post(
      "/api/payment-pix",
      pagarmePayload
    );

    return pagarmeResponse.data;
  } catch (err: any) {
    console.error(err);
    return err.response;
  }
}
