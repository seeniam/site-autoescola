export interface IPagarmeError {
  message: string;
  errors: Errors;
  request: Request;
}

export interface Errors {
  "request.card": string[];
}

export interface Request {
  type: string;
  card: Card;
}

export interface Card {
  last_four_digits: string;
  brand: string;
  holder_name: string;
  exp_month: number;
  exp_year: number;
  first_six_digits: string;
  label: string;
}
