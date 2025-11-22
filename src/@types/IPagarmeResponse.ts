export interface IPagarmeResponse {
  id: string;
  code: string;
  amount: number;
  currency: string;
  closed: boolean;
  items: Item[];
  customer: Customer;
  status: string;
  created_at: string;
  updated_at: string;
  closed_at: string;
  charges: Charge[];
  checkouts: any[];
}

export interface Item {
  id: string;
  type: string;
  description: string;
  code: string;
  amount: number;
  quantity: number;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  delinquent: boolean;
  created_at: string;
  updated_at: string;
  phones: Phones;
  metadata: any;
}

export interface Phones {}

export interface Charge {
  id: string;
  code: string;
  amount: number;
  status: string;
  currency: string;
  payment_method: string;
  funding_source: string;
  created_at: string;
  updated_at: string;
  customer: Customer2;
  last_transaction: LastTransaction;
}

export interface Customer2 {
  id: string;
  name: string;
  email: string;
  delinquent: boolean;
  created_at: string;
  updated_at: string;
  phones: Phones2;
}

export interface Phones2 {}

export interface LastTransaction {
  operation_key: string;
  id: string;
  transaction_type: string;
  gateway_id: string;
  amount: number;
  status: string;
  success: boolean;
  installments: number;
  funding_source: string;
  statement_descriptor: string;
  acquirer_name: string;
  acquirer_tid: string;
  acquirer_nsu: string;
  acquirer_auth_code: string;
  acquirer_message: string;
  acquirer_return_code: string;
  operation_type: string;
  card: Card;
  payment_type: string;
  created_at: string;
  updated_at: string;
  gateway_response: GatewayResponse;
  antifraud_response: AntifraudResponse;
  metadata: Metadata;
  qr_code: string;
  qr_code_url: string;
  line: string;
  pdf: string;
  barcode: string;
  url: string;
  expires_at: string;
}

export interface Card {
  id: string;
  first_six_digits: string;
  last_four_digits: string;
  brand: string;
  holder_name: string;
  exp_month: number;
  exp_year: number;
  status: string;
  type: string;
  created_at: string;
  updated_at: string;
  billing_address: BillingAddress;
}

export interface BillingAddress {
  zip_code: string;
  city: string;
  state: string;
  country: string;
  line_1: string;
}

export interface GatewayResponse {
  code: string;
  errors: any[];
}

export interface AntifraudResponse {}

export interface Metadata {}
