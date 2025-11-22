import { NextRequest, NextResponse } from "next/server";
import { unicfcpagApi } from "@/services/unicfcpagApi";
import { ICreateThreeDsTransactionResponse } from "@/services/payments/CreateThreeDsTransaction";
import { companyId } from "@/core/companyId";

export async function POST(req: NextRequest) {
  try {
    const {
      notification_url,
      trans_id,
      acquirer,
      bill_addr,
      browser,
      cardholder,
      merchant,
      purchase,
      three_ds_comp_ind,
      three_ds_requestor,
    } = await req.json();

    const payload = {
      company_id: companyId, // ID CFC
      notification_url,
      trans_id,
      acquirer,
      bill_addr,
      browser,
      cardholder,
      merchant,
      purchase,
      three_ds_comp_ind,
      three_ds_requestor,
    };

    const { data } = await unicfcpagApi.post<ICreateThreeDsTransactionResponse>(
      `/threeDs/auth`,
      payload,
      {
        headers: {
          Authorization: `Basic ${Buffer.from(
            "uniteg:)sAA#z9e2#Z{jT9?KrN"
          ).toString("base64")}`,
        },
      }
    );

    return NextResponse.json(data, { status: 200 });
  } catch (error: any) {
    console.error(error);
    return NextResponse.json(
      error?.response?.data || { message: "Erro ao autenticar transação 3DS" },
      { status: 400 }
    );
  }
}
