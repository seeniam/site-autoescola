import { api } from "../api";

export interface ICreateTransactionResponse {
  id: number;
  company_id: number;
  client_id: number;
  response_code: any;
  idRequest: string;
  clientName: string;
  profit: string;
  interest: any;
  qrCode: any;
  meansPayment: string;
  gateway: any;
  billValue: any;
  installmentsValue: any;
  cpf: string;
  cnpj: string;
  status: string;
  created_at: string;
  updated_at: string;
  pay_token: string;
}

export interface Payment {
  status: string;
  nit: string;
  order_id: string;
  merchant_usn: string;
  amount: string;
  pay_token: string;
}

interface IPayload {
  additional_data?: any;
  merchant_usn?: string;
  order_id?: string;
  installments: string;
  client_name: string;
  cpf: string;
  email: string;
  installment_type: string;
  authorizer_id?: string;
  payment_js?: boolean;
  authenticate?: string;
  amount: string;
  company_id: number;
}

interface IResponse {
  data: ICreateTransactionResponse;
}

export async function CreateTransaction({
  amount,
  installment_type,
  installments,
  order_id,
  additional_data,
  merchant_usn,
  authorizer_id,
  payment_js,
  authenticate,
  client_name,
  company_id,
  cpf,
  email,
}: IPayload) {
  try {
    const { data } = await api.post<IResponse>("/api/create-transaction", {
      amount,
      installment_type,
      installments,
      order_id,
      additional_data,
      merchant_usn,
      authorizer_id,
      payment_js,
      authenticate,
      client_name,
      company_id,
      cpf,
      email,
    });
    return data;
  } catch (err: any) {
    console.error(err);
    return err.response.data;
  }
}
