export interface IAuthThreeDsResponse {
  status: number;
  threeDs: ThreeDs;
}

export interface ThreeDs {
  three_ds_server: ThreeDsServer;
  acs: Acs;
  device_channel: string;
  authentication: Authentication;
  broad_info: string;
  ds: Ds;
  transaction: Transaction;
  message_version: string;
}

export interface ThreeDsServer {
  trans_id: string;
  status: string;
}

export interface Acs {
  challenge_mandated: string;
  operator_id: string;
  reference_number: string;
  trans_id: string;
  url: string;
}

export interface Authentication {
  type: string;
}

export interface Ds {
  reference_number: string;
  trans_id: string;
}

export interface Transaction {
  status: string;
}
