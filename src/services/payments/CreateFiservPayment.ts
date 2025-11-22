import { api } from "../api";
import { ICreateTransactionResponse } from "./CreateTransaction";

export interface IPaymentEntry {
  installments: string;
  installment_type: string;
  authorizer_id?: string;
  course_code: string;
  card_expiry_date?: string;
  card_security_code?: string;
  card_number?: string;
  card_name?: string;
  save_card?: boolean;
  company_id: number;
  cpf: string;
  client_name: string;
  email?: string;
  mobile?: string;
  phone?: string;
  street?: string;
  zipcode?: string;
  number?: string;
  neighborhood?: string;
  city?: string;
  state?: String;
  external_authentication?: {
    xid?: string;
    eci?: string;
    cavv: string;
  };
  additional_data?: {
    [key: string]: any;
  };
}

export async function CreateFiservPayment({
  installment_type,
  installments,
  authorizer_id,
  course_code,
  company_id,
  cpf,
  client_name,
  email,
  card_expiry_date,
  card_security_code,
  card_number,
  card_name,
  mobile,
  phone,
  street,
  zipcode,
  number,
  neighborhood,
  city,
  state,
  external_authentication,
  additional_data,
}: IPaymentEntry) {
  try {
    const { data } = await api.post<ICreateTransactionResponse>(
      "/api/create-fiserv-payment",
      {
        installment_type,
        installments,
        authorizer_id,
        course_code,
        company_id,
        cpf,
        client_name,
        email,
        card_expiry_date,
        card_security_code,
        card_number,
        card_name,
        mobile,
        phone,
        street,
        zipcode,
        number,
        neighborhood,
        city,
        state,
        external_authentication,
        additional_data,
      }
    );
    return data;
  } catch (err: any) {
    return err.response.data;
  }
}
