import { NextRequest, NextResponse } from "next/server";
import { unicfcpagApi } from "@/services/unicfcpagApi";
import { companyId } from "@/core/companyId";

export async function POST(req: NextRequest) {
  try {
    const { brand_id, card_number } = await req.json();

    const { data } = await unicfcpagApi.post(
      `/threeDs/transaction`,
      {
        brand_id,
        company_id: companyId, // ID CFC
        card_number,
      },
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
      error?.response?.data || { message: "Erro ao verificar transação 3DS" },
      { status: 400 }
    );
  }
}
