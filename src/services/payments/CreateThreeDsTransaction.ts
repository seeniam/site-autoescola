import { api } from "../api";

export interface IEntry {
  card_number: string;
  company_id: number;
  brand_id: string;
}

export interface ICreateThreeDsTransactionResponse {
  status: number;
  threeDs: ThreeDs;
}

export interface ThreeDs {
  three_ds_method_url: string;
  three_ds_server: ThreeDsServer;
  acs: Acs;
  brand_id: string;
  ds: Ds;
  message_version: string;
}

export interface ThreeDsServer {
  trans_id: string;
  status: string;
}

export interface Acs {
  protocol_version: ProtocolVersion;
}

export interface ProtocolVersion {
  start: string;
  end: string;
}

export interface Ds {
  protocol_version: ProtocolVersion2;
}

export interface ProtocolVersion2 {
  start: string;
  end: string;
}

export async function CreateThreeDsTransaction({
  card_number,
  company_id,
  brand_id,
}: IEntry) {
  try {
    const { data } = await api.post<ICreateThreeDsTransactionResponse>(
      "/api/create-threeds-transaction",
      {
        card_number,
        company_id,
        brand_id,
      }
    );
    return data;
  } catch (err: any) {
    console.error(err);
    return err.response.data;
  }
}
