export type IPaymentResponse = {
  code: string;
  message: string;
  payment: Payment;
};

export interface Payment {
  authorizer_code: string;
  authorizer_message: string;
  status: string;
  nit: string;
  order_id: string;
  customer_receipt: string;
  authorizer_id: string;
}
