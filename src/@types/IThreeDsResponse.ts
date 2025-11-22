export interface IThreeDsResponse {
  three_ds_server: ThreeDsServer;
  brand_id: string;
  eci: string;
  device_channel: string;
  authentication: Authentication;
}

export interface ThreeDsServer {
  trans_id: string;
  status: string;
}

export interface Authentication {
  value: string;
}
