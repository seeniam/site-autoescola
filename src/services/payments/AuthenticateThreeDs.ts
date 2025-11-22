import { IAuthThreeDsResponse } from "@/@types/IAuthThreeDsResponse";
import { api } from "../api";

interface IEntry {
  trans_id: string;
  notification_url: string;
  company_id: number;
  three_ds_comp_ind: string;
  three_ds_requestor: ThreeDsRequestor;
  acquirer: Acquirer;
  browser: Browser;
  cardholder: Cardholder;
  merchant: Merchant;
  purchase: Purchase;
}

interface ThreeDsRequestor {
  authentication_ind: string;
  url: string;
}

interface Acquirer {
  bin: string;
  merchant_id: string;
}

interface Browser {
  screen_height: string;
  screen_width: string;
  color_depth: string;
  user_agent: string;
  ip: string;
}

interface Cardholder {
  card_expiry_date: string;
  name: string;
  mobile_phone: MobilePhone;
  acct: Acct;
}

interface MobilePhone {
  cc: string;
  subscriber: string;
}

interface Acct {
  number: string;
}

interface Merchant {
  mcc: string;
}

interface Purchase {
  amount: string;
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

export async function AuthenticateThreeDs({
  company_id,
  notification_url,
  trans_id,
  acquirer,
  browser,
  cardholder,
  merchant,
  purchase,
  three_ds_comp_ind,
  three_ds_requestor,
}: IEntry) {
  try {
    const { data } = await api.post<IAuthThreeDsResponse>("/api/threeds-auth", {
      company_id,
      notification_url,
      trans_id,
      acquirer,
      browser,
      cardholder,
      merchant,
      purchase,
      three_ds_comp_ind,
      three_ds_requestor,
    });
    return data;
  } catch (err: any) {
    console.error(err);
    return err.response.data;
  }
}
